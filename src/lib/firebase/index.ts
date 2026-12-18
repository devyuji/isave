import {
	FIREBASE_APIKEY,
	FIREBASE_APPID,
	FIREBASE_AUTHDOMAIN,
	FIREBASE_MEASUREMENTID,
	FIREBASE_PROJECTID,
	FIREBASE_STORAGEBUCKET
} from '$app/env/public';
import { initializeApp, type FirebaseApp } from 'firebase/app';

class FB {
	config;
	app;

	constructor() {
		this.config = {
			apiKey: FIREBASE_APIKEY, // Retrieve this from your Firebase Project Settings

			authDomain: FIREBASE_AUTHDOMAIN,

			projectId: FIREBASE_PROJECTID,

			storageBucket: FIREBASE_STORAGEBUCKET,

			messagingSenderId: '393479603406',

			appId: FIREBASE_APPID,

			measurementId: FIREBASE_MEASUREMENTID // Optional for v7.20.0+, but recommended as a fallback
		};

		this.app = initializeApp(this.config);
	}
}

export const fb = new FB();
