import express, { Request, Response, NextFunction } from 'express'
import { createProxyMiddleware, Options } from 'http-proxy-middleware'
import cors from 'cors'
import dotenv from 'dotenv'
import morgan from 'morgan'

dotenv.config()

const app = express()

// Environment variables
const FHIR_BASE_URL = process.env.FHIR_BASE_URL || 'http://hapi.fhir.org/baseR4'
const PORT = Number(process.env.PORT) || 3001

// Basic middleware
app.use(cors())
app.use(express.json())
if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'))
}

// Inject a FHIR meta tag for all POST/PUT resources created by your app
app.use('/fhir', (req: Request, res: Response, next: NextFunction) => {
    const method = req.method.toUpperCase()
    if ((method === 'POST' || method === 'PUT') && req.body?.resourceType) {
        req.body.meta = req.body.meta || {}
        req.body.meta.tag = [
            ...(req.body.meta.tag || []),
            {
                system: 'http://tmf.health/apps',
                code: 'patient-listing-app',
                display: 'Patient Listing App',
            },
        ]
    }
    next()
})

// Proxy middleware to forward all FHIR requests
app.use(
    '/fhir',
    createProxyMiddleware({
        target: FHIR_BASE_URL,
        changeOrigin: true,
        pathRewrite: { '^/fhir': '' },
        onProxyReq: (proxyReq: any, req: Request) => {
            proxyReq.setHeader('Content-Type', 'application/fhir+json')
        },
    } as Options),
)

// Health check
app.get('/', (_req: Request, res: Response) => {
    res.send('FHIR Proxy (TypeScript) running')
})

// Start server
app.listen(PORT, () => {
    console.log(`✅ FHIR proxy listening at http://localhost:${PORT}/fhir`)
    console.log(`↪ Forwarding requests to ${FHIR_BASE_URL}`)
})
