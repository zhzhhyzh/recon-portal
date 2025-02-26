import { API_ROUTES } from "@app/routes/apis"
import { api } from "@app/utils/AxiosUtils"

export async function dashboard(): Promise<any> {
    const result = await api(API_ROUTES.USER_LOGIN, 'GET')
    return result
}