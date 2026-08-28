import path from "node:path";

import connectFlash from "connect-flash";
import express from "express";
import session from "express-session";
import helmet from "helmet";
import methodOverride from "method-override";
import morgan from "morgan";

import { env } from "@infrastructure/config/env";

import { errorMiddleware } from "./middlewares/error.middleware";
import { notFoundMiddleware } from "./middlewares/not-found.middleware";
import routes from "./routes";

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(helmet());
app.use(morgan(env.NODE_ENV === "development" ? "dev" : "combined"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));

app.use(
	session({
		secret: env.SESSION_SECRET,
		resave: false,
		saveUninitialized: false,
		cookie: { maxAge: 1000 * 60 * 60 },
	})
);
app.use(connectFlash());

app.use((req, res, next) => {
	res.locals.success = req.flash("success");
	res.locals.error = req.flash("error");
	res.locals.warning = req.flash("warning");
	next();
});

app.use("/", routes);

app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;
