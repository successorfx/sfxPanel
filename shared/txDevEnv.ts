/**
 * The type of the TXDEV_ env variables
 */
export type TxDevEnvType = {
    //has default
    //set in scripts/build/dev.ts
    ENABLED: boolean,

    //required in core/webserver, core/getReactIndex.ts
    //set in scripts/build/dev.ts
    SRC_PATH?: string,

    //has default
    //required in core/getReactIndex.ts, panel/vite.config.ts
    VITE_URL: string,

    //only used in dev mode, see core/lib/txApi.ts
    TXAPI_URL?: string,

    //must be in .env
    //required in scripts/dev.ts and nui/vite.config.ts
    FXSERVER_PATH?: string,

    //Can be used even without ENABLED
    VERBOSE: boolean, //has default
    CFXKEY?: string,
    STEAMKEY?: string,
    EXT_STATS_HOST?: string,
    LAUNCH_ARGS?: string[],
};
type EnvParsers = {
    [K in keyof TxDevEnvType]-?: (value: string) => TxDevEnvType[K]
};


/**
 * Configuration for the TXDEV_ env variables
 */
const readString = (value: string) => value;
const envParsers: EnvParsers = {
    SRC_PATH: readString,
    FXSERVER_PATH: readString,
    VITE_URL: readString,
    TXAPI_URL: (value) => value.replace(/\/+$/, '') || undefined,
    ENABLED: Boolean,
    VERBOSE: Boolean,
    CFXKEY: readString,
    STEAMKEY: readString,
    EXT_STATS_HOST: readString,
    LAUNCH_ARGS: (value) => {
        const args = value.split(/\s+/).filter(Boolean);
        return args.length ? args : undefined;
    },
};


/**
 * Parses the TXDEV_ env variables
 */
export const parseTxDevEnv = () => {
    const txDevEnv: TxDevEnvType = {
        VITE_URL: 'http://localhost:40122',
        ENABLED: false,
        VERBOSE: false,
    };
    const parseValue = <K extends keyof TxDevEnvType>(key: K, parser: (value: string) => TxDevEnvType[K]) => {
        const value = process.env[`TXDEV_${key}`];
        if (value === undefined) return;
        const parsed = parser(value);
        if (parsed !== undefined) txDevEnv[key] = parsed;
    };
    for (const key of Object.keys(envParsers) as (keyof TxDevEnvType)[]) {
        parseValue(key, envParsers[key]);
    }
    return txDevEnv;
}
