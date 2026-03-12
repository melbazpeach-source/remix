import type { SessionStorage } from '@remix-run/session';
export interface RedisSessionStorageClient {
    /** Gets the value stored at the given key, or `null` if the key does not exist. */
    get(key: string): Promise<string | null> | string | null;
    /** Sets the value at the given key. */
    set(key: string, value: string): Promise<unknown> | unknown;
    /** Deletes the given key. */
    del(key: string): Promise<unknown> | unknown;
    /** Sets the value at the given key with an expiry time in seconds. */
    setEx?(key: string, ttlSeconds: number, value: string): Promise<unknown> | unknown;
    /** Sets the expiry time in seconds for the given key. */
    expire?(key: string, ttlSeconds: number): Promise<unknown> | unknown;
}
export interface RedisSessionStorageOptions {
    /**
     * Prefix for session keys in Redis.
     *
     * @default 'session:'
     */
    keyPrefix?: string;
    /**
     * Session TTL in seconds. If set, the session key expires automatically.
     *
     * @default undefined
     */
    ttl?: number;
    /**
     * Whether to reuse session IDs sent from the client that are not found in storage.
     *
     * @default false
     */
    useUnknownIds?: boolean;
}
/**
 * Creates a session storage backed by Redis.
 *
 * @param client Redis client with get/set/del methods
 * @param options Session storage options
 * @returns The session storage
 */
export declare function createRedisSessionStorage(client: RedisSessionStorageClient, options?: RedisSessionStorageOptions): SessionStorage;
//# sourceMappingURL=redis-storage.d.ts.map