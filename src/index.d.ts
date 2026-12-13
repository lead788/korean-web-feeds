export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: string; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface SubsidiesInput {
	/** 검색어(한글 가능, 1~100자). */
	keyword: string;
	/** 결과 수(1~50, 기본 20). */
	limit?: number;
}
/** 정부 지원사업 */
export function subsidies(input: SubsidiesInput, options?: ApickOptions): Promise<ApickResponse>;

export interface JobPostingsInput {
	/** 검색어(한글 가능, 1~100자). */
	keyword: string;
	/** 결과 수(1~50, 기본 20). */
	limit?: number;
}
/** 국내 채용공고 */
export function jobPostings(input: JobPostingsInput, options?: ApickOptions): Promise<ApickResponse>;

export interface HiringSignalsInput {
	/** 검색어(한글 가능, 1~100자). */
	keyword: string;
	/** 결과 수(1~50, 기본 20). */
	limit?: number;
}
/** 기업 채용 신호 */
export function hiringSignals(input: HiringSignalsInput, options?: ApickOptions): Promise<ApickResponse>;

export interface CompanyNewsInput {
	/** 검색어(한글 가능, 1~100자). */
	keyword: string;
	/** 결과 수(1~50, 기본 20). */
	limit?: number;
}
/** 기업 뉴스 */
export function companyNews(input: CompanyNewsInput, options?: ApickOptions): Promise<ApickResponse>;

export interface RealestateNewsInput {
	/** 검색어(한글 가능, 1~100자). */
	keyword: string;
	/** 결과 수(1~50, 기본 20). */
	limit?: number;
}
/** 부동산 뉴스 */
export function realestateNews(input: RealestateNewsInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	subsidies(input: SubsidiesInput, options?: ApickOptions): Promise<ApickResponse>;
	jobPostings(input: JobPostingsInput, options?: ApickOptions): Promise<ApickResponse>;
	hiringSignals(input: HiringSignalsInput, options?: ApickOptions): Promise<ApickResponse>;
	companyNews(input: CompanyNewsInput, options?: ApickOptions): Promise<ApickResponse>;
	realestateNews(input: RealestateNewsInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof subsidies;
export default main;
