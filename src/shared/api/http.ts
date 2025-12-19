import axios from "axios"

const baseURL = import.meta.env.VITE_CURRENCY_API_BASE_URL as string | undefined
const apiKey = import.meta.env.VITE_CURRENCY_API_KEY as string | undefined

if (!baseURL) throw new Error("Missing VITE_CURRENCY_API_BASE_URL")
if (!apiKey) throw new Error("Missing VITE_CURRENCY_API_KEY")

export const http = axios.create({
    baseURL,
    timeout: 10_000,
})

http.interceptors.request.use((config) => {
    config.params = { ...(config.params ?? {}), api_key: apiKey }
    return config
})