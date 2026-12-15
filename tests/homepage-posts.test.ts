import assert from "node:assert/strict";
import test from "node:test";
import { selectHomepagePosts } from "../src/utils/homepagePosts.ts";

function post(id: string, date: string, featured?: boolean) {
	return {
		id,
		data: {
			date: new Date(date),
			...(featured === undefined ? {} : { featured }),
		},
	};
}

test("latest posts are the six newest in reverse chronological order", () => {
	const posts = [
		post("old", "2020-01-01"),
		post("n3", "2024-03-01"),
		post("n1", "2024-05-01"),
		post("n6", "2024-01-01"),
		post("n2", "2024-04-01"),
		post("n5", "2024-01-15"),
		post("n4", "2024-02-01"),
		post("older", "2019-01-01"),
	];
	const { latest } = selectHomepagePosts(posts);
	assert.deepEqual(
		latest.map((entry) => entry.id),
		["n1", "n2", "n3", "n4", "n5", "n6"],
	);
});

test("featured writings are hidden when no posts are flagged", () => {
	const posts = [post("a", "2024-01-02", false), post("b", "2024-01-01")];
	const { featured, latest } = selectHomepagePosts(posts);
	assert.deepEqual(featured, []);
	assert.deepEqual(
		latest.map((entry) => entry.id),
		["a", "b"],
	);
});

test("flagged posts stay in latest posts and featured stays newest-first", () => {
	const posts = [
		post("latest-only", "2024-06-01"),
		post("feat-older", "2024-02-01", true),
		post("feat-newer", "2024-04-01", true),
		post("plain", "2024-03-01", false),
	];
	const { featured, latest } = selectHomepagePosts(posts);
	assert.deepEqual(
		featured.map((entry) => entry.id),
		["feat-newer", "feat-older"],
	);
	assert.deepEqual(
		latest.map((entry) => entry.id),
		["latest-only", "feat-newer", "plain", "feat-older"],
	);
});

test("more than three featured posts shows only the three newest flagged posts", () => {
	const posts = [
		post("f1", "2024-01-01", true),
		post("f4", "2024-04-01", true),
		post("f2", "2024-02-01", true),
		post("f3", "2024-03-01", true),
		post("plain", "2024-05-01", false),
	];
	const { featured } = selectHomepagePosts(posts);
	assert.deepEqual(
		featured.map((entry) => entry.id),
		["f4", "f3", "f2"],
	);
});

test("an older featured post still appears when it is outside the latest six", () => {
	const posts = [
		post("f-old", "2018-01-01", true),
		...Array.from({ length: 6 }, (_, index) =>
			post("n" + index, `2024-0${index + 1}-01`),
		),
	];
	const { featured, latest } = selectHomepagePosts(posts);
	assert.deepEqual(
		featured.map((entry) => entry.id),
		["f-old"],
	);
	assert.equal(
		latest.some((entry) => entry.id === "f-old"),
		false,
	);
	assert.equal(latest.length, 6);
	assert.deepEqual(
		latest.map((entry) => entry.id),
		["n5", "n4", "n3", "n2", "n1", "n0"],
	);
});

test("equal publish dates keep the collection order used by the blog index", () => {
	const sameDay = new Date("2024-05-01T00:00:00Z");
	const posts = [
		{ id: "b", data: { date: sameDay } },
		{ id: "a", data: { date: sameDay, featured: true } },
		{ id: "c", data: { date: sameDay, featured: true } },
	];
	const { featured, latest } = selectHomepagePosts(posts);
	assert.deepEqual(
		latest.map((entry) => entry.id),
		["b", "a", "c"],
	);
	assert.deepEqual(
		featured.map((entry) => entry.id),
		["a", "c"],
	);
});
