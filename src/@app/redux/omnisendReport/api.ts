import { API_ROUTES } from "@app/routes/apis";
import { api } from "@app/utils/AxiosUtils";

export async function listReport(data: any = {}): Promise<any> {
  const result = await api(API_ROUTES.OMNI_REPORT_HISTORY, "GET", data);
  return result;
}

export async function downloadReport(data: any = {}): Promise<any> {
  const result = await api(API_ROUTES.OMNI_REPORT_DOWNLOAD, "GET", data);
  return result;
}


export async function generateReport(data: any = {}): Promise<any> {
  const result = await api(API_ROUTES.OMNI_REPORT_GENERATE, "POST", data);
  return result;
}
