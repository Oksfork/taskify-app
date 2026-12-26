export const LOGIN_PATH = "/auth/login";
export const HOME_PATH = "/projects";

export function isLoginPath(pathname: string) {
  return pathname === LOGIN_PATH;
}

export function getSessionRedirect(pathname: string, isAuthenticated: boolean) {
  if (!isAuthenticated && !isLoginPath(pathname)) {
    return LOGIN_PATH;
  }

  if (isAuthenticated && isLoginPath(pathname)) {
    return HOME_PATH;
  }

  return null;
}
