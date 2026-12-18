import { API_KEY, API_URI, USER_AGENT, PAUSE_API } from '$app/env/private';
import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import type { Post } from '#lib/types/post.ts';

export const load: PageServerLoad = async ({ url, fetch }) => {
	const instagramUrl = url.searchParams.get('url');

	if (!instagramUrl) {
		return error(400, 'Invalid URL');
	}

	if (PAUSE_API) {
		console.log('api is pause by admin');
		return error(400, 'API Paused');
	}

	const config: RequestInit = {
		headers: {
			'content-type': 'application/json',
			'user-agent': USER_AGENT,
			'x-api-key': API_KEY
		},
		body: JSON.stringify({ url: instagramUrl }),
		method: 'POST'
	};

	const apiUrl = new URL(API_URI);
	const response = await fetch(apiUrl, config);

	if (!response.ok) {
		return error(500, 'Server error');
	}

	const data: Post = await response.json();

	if (data.status !== 'ok') {
		return error(500, 'Server error');
	}

	return {
		response: data
	};
};
