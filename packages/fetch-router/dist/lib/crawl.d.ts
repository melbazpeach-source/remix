export interface CrawlResult {
    pathname: string;
    filepath: string;
    response: Response;
}
export interface CrawlOptions {
    /**
     * Initial URL paths to put in the crawl queue.
     * @default ['/']
     */
    paths?: string[];
    /**
     * Whether to follow outbound links found in HTML documents.
     * @default true
     */
    spider?: boolean;
    /**
     * Maximum number of concurrent requests.
     * @default 1
     */
    concurrency?: number;
}
export declare function crawl(router: {
    fetch(request: Request): Promise<Response>;
}, options?: CrawlOptions): AsyncIterableIterator<CrawlResult>;
//# sourceMappingURL=crawl.d.ts.map