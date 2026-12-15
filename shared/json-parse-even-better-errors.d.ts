declare module 'json-parse-even-better-errors' {
    function parseJsonError(
        input: string,
        reviver?: (key: string, value: unknown) => unknown,
        context?: number,
    ): unknown;

    namespace parseJsonError {
        class JSONParseError extends SyntaxError {
            constructor(error: unknown, input: string, context?: number, caller?: (...args: never[]) => unknown);
        }
    }

    export = parseJsonError;
}
