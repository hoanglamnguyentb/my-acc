import {
  anhChuKySoType,
  ChangePasswordType,
  createEditType,
  DataToSend,
  searchUserData,
  tableUserDataType,
} from "@/types/auth/User";
import { apiService } from "../index";
import { DropdownOption, Response, ResponsePageList } from "@/types/general";

class UserService {
  public async getDataByPage(
    searchData: searchUserData
  ): Promise<Response<ResponsePageList<tableUserDataType[]>>> {
    try {
      const response = await apiService.post<
        Response<ResponsePageList<tableUserDataType[]>>
      >("/User/GetData", searchData);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  public async Create(formData: createEditType): Promise<Response> {
    try {
      const response = await apiService.post<Response>(
        "/User/Create",
        formData
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  public async Update(formData: createEditType): Promise<Response> {
    try {
      const response = await apiService.put<Response>("/User/Update", formData);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  public async Delete(id: string): Promise<Response> {
    try {
      const response = await apiService.delete<Response>("/User/Delete/" + id);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  public async Lock(id: string): Promise<Response> {
    try {
      const response = await apiService.delete<Response>("/User/Lock/" + id);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  public async exportExcel(): Promise<Response> {
    try {
      const response = await apiService.get<Response>("/User/export");
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  public async exportTemplateImport(): Promise<Response> {
    try {
      const response = await apiService.get<Response>(
        "/User/exportTemplateImport"
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  public async getDataImportView(): Promise<Response> {
    try {
      const response = await apiService.get<Response>("/User/import");
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  public async saveImport(form: DataToSend): Promise<Response> {
    try {
      const response = await apiService.post<Response>(
        "/User/importExcel",
        form
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  public async getDropdown(
    phongBanCode?: string
  ): Promise<Response<DropdownOption[]>> {
    try {
      let url = "/User/GetDropDown";
      if (phongBanCode) {
        url += `?phongBanCode=${phongBanCode}`;
      }
      const response = await apiService.get<Response<DropdownOption[]>>(url);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  public async ganChuKy(form: anhChuKySoType): Promise<Response> {
    try {
      const response = await apiService.post<Response>("/User/GanChuKy", form);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  public async getChuKy(id: string): Promise<Response> {
    try {
      const response = await apiService.get<Response>("/User/GetChuKy/" + id);
      return response.data;
    } catch (error) {
      throw error;
    }
  }
  public async ChangePassword(formData: ChangePasswordType): Promise<Response> {
    try {
      const response = await apiService.post<Response>(
        "/Account/ChangePassword",
        formData
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  }
  public async getDropdownByIdDonVi(
    id: string
  ): Promise<Response<DropdownOption[]>> {
    try {
      const response = await apiService.get<Response<DropdownOption[]>>(
        "/User/GetDropDownByIdDonVi?IdDonVi=" + id
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  public async getDropDownCanBoTiepCongDan(
    id: string | null | undefined
  ): Promise<Response<DropdownOption[]>> {
    try {
      const response = await apiService.get<Response<DropdownOption[]>>(
        "/User/getDropDownCanBoTiepCongDan?IdDonVi=" + id
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  public async GetProfile(): Promise<Response> {
    try {
      const response = await apiService.get<Response>("/User/GetProfile");
      return response.data;
    } catch (error) {
      throw error;
    }
  }
  public async UploadAvatar(file: File): Promise<Response> {
    try {
      const formData = new FormData();
      formData.append("file", file);
      const response = await apiService.post<Response>(
        "/User/UploadAvatar",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  }
  public async UploadChuKy(file: File, userId: string): Promise<Response> {
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("userId", userId);
      const response = await apiService.post<Response>(
        "/User/UploadChuKy",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  }
  public async resetDefaultPassword(id: string): Promise<Response> {
    try {
      const response = await apiService.post<Response>(
        `/Account/ResetDefaultPassword/${id}`
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  }
  public async UpdatePasswordSoHoa(model: {
    PasswordSoHoa: string;
    ConfirmPasswordSoHoa: string;
    Password: string;
  }): Promise<Response> {
    try {
      const response = await apiService.post<Response>(
        "/User/update-password-sohoa",
        model
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  }
  public async CheckPasswordSoHoa(model: {
    PasswordSoHoa: string;
  }): Promise<Response> {
    try {
      const response = await apiService.post<Response>(
        "/User/check-password-sohoa",
        model
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  }
}

export const userService = new UserService();
