const RoleConstant = {
  ChuyenVienPhong: 'CV_PHONG',
  Admin: 'Admin',
  Guest: 'Guest',
};

export default RoleConstant;

export function hasRole(stringRole: string, roleList: string[]): boolean {
  if (!stringRole || !roleList || roleList.length === 0) {
    return false;
  }
  return roleList.includes(stringRole);
}
