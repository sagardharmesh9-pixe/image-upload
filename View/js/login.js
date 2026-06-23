const toast = new Notyf({
  position: {
    x: "center",
    y: "top",
  },
});



const login = async (e) => {
  
    e.preventDefault();
    try{
    console.log("hello")
    const form = e.target;
    const elements = form.elements;
    const payload = {
      email: elements.email.value,
      password: elements.password.value,
    };

    const { data } = await axios.post(
  "http://localhost:3000/login",
  payload
);
console.log(data)

toast.success(data.message);

setTimeout(() => {
  window.location.href = "./file.html";
}, 2000);
  } catch (err) {
    toast.error(err.response ? err.response.data.message : err.message);
  }
};




