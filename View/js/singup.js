const toast = new Notyf({
  position: {
    x: "center",
    y: "top",
  },
});

const singup = async (e) => {
  
    e.preventDefault();
    
    try{
    const form = e.target;
    const elements = form.elements;
    // console.log(elements)

    const payload = {
      fullname: elements.fullname.value,
      mobile: elements.mobile.value,
      email: elements.email.value,
      password: elements.password.value,
    };

    console.log(payload);

    const { data } = await axios.post("http://localhost:3000/user", payload);
    console.log(data)
    toast.success(data.message);
    setTimeout(() => {
      location.href = "../app/login.html";
    }, 2000);
  } catch (err) {
    toast.error(err.response ? err.response.data.message : err.message);
  }
};
