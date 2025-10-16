# Patient Facing Application Proxy

This project serves as a proxy for the patient-facing application at [https://patient-listing-frontend.onrender.com/](https://patient-listing-frontend.onrender.com/), forwarding requests to the FHIR server.

## Project Setup

To set up this project locally, follow these steps:

1. Clone the repository.
2. Install the necessary dependencies by running the following command:

```bash
npm install
```

3. Create a `.env` file in the root directory of the project and add the following variables:

```bash
FHIR_BASE_URL=http://hapi.fhir.org/baseR4
PORT=3001
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

Replace the `your_cloudinary_cloud_name`, `your_cloudinary_api_key`, and `your_cloudinary_api_secret` with your actual Cloudinary credentials.

4. Start the server by running the following command:

```bash
npm run dev
```

## Project Structure

The project structure is as follows:

```
.
├── src
│   ├── server.ts
│   └── ...
├── dist
├── .env.example
├── package.json
├── tsconfig.json
└── ...
```

-   `src/server.ts`: The main entry point of the server.
-   `dist`: The output directory for the compiled TypeScript code.
-   `.env.example`: An example `.env` file with the required environment variables.
-   `package.json`: The project's package.json file.
-   `tsconfig.json`: The TypeScript configuration file.

## Environment Variables

The following environment variables are required:

-   `FHIR_BASE_URL`: The base URL of the FHIR server.
-   `PORT`: The port number on which the server will listen.
-   `CLOUDINARY_CLOUD_NAME`: The Cloudinary cloud name.
-   `CLOUDINARY_API_KEY`: The Cloudinary API key.
-   `CLOUDINARY_API_SECRET`: The Cloudinary API secret.

## Contributing

Contributions are welcome! Please follow the [contributing guidelines](CONTRIBUTING.md) when submitting pull requests or issues.

## License

This project is licensed under the [MIT License](LICENSE).

```

Please note that you need to create the `readme.md` file in the root directory of your project and add the above content to it.
```
