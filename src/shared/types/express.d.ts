import "express-session";

declare global {
	namespace Express {
		interface Request {
			flash(type: string, message?: string | string[]): string[] | void;
		}
	}
}

export {};
