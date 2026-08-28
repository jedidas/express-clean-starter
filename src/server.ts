import { env } from "@infrastructure/config/env";
import app from "@presentation/http/app";

app.listen(env.PORT, () => {
	console.log(`Servidor escuchando en http://localhost:${env.PORT}`);
});
