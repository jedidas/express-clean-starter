declare module "connect-flash" {
	import { RequestHandler } from "express";

	function flash(): RequestHandler;

	export = flash;
}
