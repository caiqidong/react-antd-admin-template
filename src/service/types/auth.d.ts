/**
 * 命名空间 Api.Auth
 *
 * 后端 API 模块：认证模块
 */
declare namespace Api {
  namespace Auth {
    /** 登录请求参数 */
    type LoginParams = {
      /** 密码 */
      password: string;
      /** 用户名 */
      username: string;
    };

    /** 登录响应数据 */
    type LoginResponse = LoginToken;

    /** 登录令牌 */
    interface LoginToken {
      /** 刷新令牌 */
      refreshToken: string;
      /** 访问令牌 */
      token: string;
    }

    /** 用户信息 */
    interface UserInfo {
      avatar: string;
      /** 兼容字段: 当前后端未返回时由前端补默认值 */
      buttons?: string[];
      createBy: string;
      createTime: string;
      email: string;
      id: number;
      loginDate: string;
      loginIp: string;
      nickname: string;
      phone: string;
      remark: string;
      /** 兼容字段: 当前后端未返回时由前端补默认值 */
      roles?: string[];
      status: string;
      updateBy: string;

      updateTime: string | null;
      username: string;
    }

    /** 用户认证信息 */
    type Info = {
      /** 访问令牌 */
      token: LoginToken['token'];
      /** 用户信息 */
      userInfo: UserInfo;
    };
  }
}
