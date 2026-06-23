// window.onload = () => {
//   uploadImage();
// };


  const toast = new Notyf({
    position: {
      x: "center",
      y: "top",
    },
  });

  const uploadImage = async (e) => {
    e.preventDefault();

    try {
      const file = document.getElementById("input");
      // const file = document.getElementById("file-input");
      
      const formData = new FormData();
      formData.append("file", file.files[0]);

      const {data} = await axios.post(
        "http://localhost:3000/file",
        formData
      );

      console.log(data)
      toast.success("Image Upload Successfully");
      console.log(data.message);

    } catch (err) {
      toast.error(err.message);
    }
  };
