$(function () {
  const form = $("#registrationForm");
  const today = new Date();
  const todayString = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  $("#dob").attr("max", todayString);

  function error(id, message) { $("#" + id + "Error").text(message); }
  function clearErrors() { $(".error").text(""); }

  function validate() {
    clearErrors();
    let ok = true;
    const name = $("#fullName").val().trim();
    const email = $("#email").val().trim();
    const phone = $("#phone").val().trim();
    const dob = $("#dob").val();
    const gender = $("#gender").val();
    const course = $("#course").val();
    const address = $("#address").val().trim();
    const qualification = $("#qualification").val();
    const score = $("#score").val();

    if (!/^[A-Za-z][A-Za-z\\s.'-]{1,59}$/.test(name)) { error("fullName", "Enter a valid name with at least two characters."); ok = false; }
    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(email)) { error("email", "Enter a valid email address."); ok = false; }
    if (!/^[6-9][0-9]{9}$/.test(phone)) { error("phone", "Enter a valid 10-digit mobile number."); ok = false; }
    if (!dob || dob > todayString) { error("dob", "Choose a valid date that is not in the future."); ok = false; }
    if (!gender) { error("gender", "Choose a gender option."); ok = false; }
    if (!course) { error("course", "Choose a course."); ok = false; }
    if (!address || address.length > 300) { error("address", "Address is required (maximum 300 characters)."); ok = false; }
    if (!qualification) { error("qualification", "Choose your highest qualification."); ok = false; }
    if (score !== "" && (!Number.isFinite(Number(score)) || Number(score) < 0 || Number(score) > 100)) { error("score", "Enter a value from 0 to 100, or leave it blank."); ok = false; }
    if (!$("#declaration").is(":checked")) { error("declaration", "Accept the declaration to continue."); ok = false; }
    return ok;
  }

  form.on("submit", function (event) {
    if (!validate()) {
      event.preventDefault();
      const first = $(".error").filter(function () { return $(this).text() !== ""; }).first();
      if (first.length) $("html, body").animate({ scrollTop: first.offset().top - 130 }, 250);
    }
  });
  $("#resetButton").on("click", function () { clearErrors(); });
  $("input, select, textarea").on("input change", function () {
    const id = this.id + "Error";
    $("#" + id).text("");
  });
});
