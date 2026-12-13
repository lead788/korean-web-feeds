'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	subsidies: { path: "/rest/subsidy_program", method: "POST" },
	jobPostings: { path: "/rest/job_postings", method: "POST" },
	hiringSignals: { path: "/rest/hiring_signal", method: "POST" },
	companyNews: { path: "/rest/company_news", method: "POST" },
	realestateNews: { path: "/rest/realestate_news", method: "POST" },
};

/** 정부 지원사업 */
function subsidies(input, options) {
	return request(OPS.subsidies, input, options);
}

/** 국내 채용공고 */
function jobPostings(input, options) {
	return request(OPS.jobPostings, input, options);
}

/** 기업 채용 신호 */
function hiringSignals(input, options) {
	return request(OPS.hiringSignals, input, options);
}

/** 기업 뉴스 */
function companyNews(input, options) {
	return request(OPS.companyNews, input, options);
}

/** 부동산 뉴스 */
function realestateNews(input, options) {
	return request(OPS.realestateNews, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		subsidies: bind(subsidies),
		jobPostings: bind(jobPostings),
		hiringSignals: bind(hiringSignals),
		companyNews: bind(companyNews),
		realestateNews: bind(realestateNews),
	};
}

module.exports = subsidies;
module.exports.default = subsidies;
Object.assign(module.exports, { subsidies, jobPostings, hiringSignals, companyNews, realestateNews, createClient, ApickError });
