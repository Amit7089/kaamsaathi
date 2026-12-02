
export const logoutUser = () => {
  localStorage.removeItem("kaamsaathi_token");
  localStorage.removeItem("kaamsaathi_user");

  window.location.href = "/login";
};
