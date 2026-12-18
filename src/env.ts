import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	API_KEY: { static: true, public: false },
	API_URI: { static: true, public: false },
	USER_AGENT: { static: true, public: false },
	PAUSE_API: {
		public: false,
		schema: (value) => {
			if (!value) throw new Error('pause env not found.');

			return value === '1';
		}
	},
	FIREBASE_APIKEY: { public: true },
	FIREBASE_AUTHDOMAIN: { public: true },
	FIREBASE_PROJECTID: { public: true },
	FIREBASE_STORAGEBUCKET: { public: true },
	FIREBASE_APPID: { public: true },
	FIREBASE_MEASUREMENTID: { public: true }
});
