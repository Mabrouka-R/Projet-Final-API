// ========= /
const baseUrl = "https://tarmeezacademy.com/api/v1"


// function login
function loginBtnClicked(){
  const username = document.getElementById("username-input").value
  const password = document.getElementById("password-input").value
  const params = {
    "username" : username,
    "password" : password
  }
  const url = `${baseUrl}/login`
  axios.post(url , params)
  .then((response) => {
    localStorage.setItem("token", response.data.token)
    localStorage.setItem("user", JSON.stringify(response.data.user))


    const modal = document.getElementById("login-modal");
    // let modalInstance = bootstrap.Modal.getOrCreateInstance(modal);
    // modalInstance.hide();
    modal.close();
    // alert("user logged in successfully")
    showSuccessAlert("user logged in successfully !")
   
    setupUI()
  }) 
}

function logout(){
  localStorage.removeItem("token")
  localStorage.removeItem("user")
  showSuccessAlert("logged out successfully")
   
  setupUI()
}


function registerBtnClicked() {

    const username = document.getElementById("register-username-input").value;
    const password = document.getElementById("register-password-input").value;
    const name = document.getElementById("register-name-input").value;
    const image = document.getElementById("profile-image-input").files[0];

    let formData = new FormData();

    formData.append("username", username);
    formData.append("password", password);
    formData.append("name", name);

    if (image) {
        formData.append("image", image);
    }

    const url = `${baseUrl}/register`;

    axios.post(url, formData)

    .then((response) => {

        localStorage.setItem("token", response.data.token);
        localStorage.setItem("user", JSON.stringify(response.data.user));

        document.getElementById("register-modal").close();

        showSuccessAlert("User registered successfully!");

        setupUI();

    })

    .catch((error) => {

        console.log("Registration error:", error);
        console.log("Server response:", error.response?.data);

        alert(error.response?.data?.message || "Registration failed");

    });
}


function showSuccessAlert(message) {

    const alertPlaceholder = document.getElementById('success-alert');

    const wrapper = document.createElement('div');

    wrapper.innerHTML = `
        <div class="alert alert-success fade show bg-success role="alert">
            ${message}
        </div>
    `;

    const alertElement = wrapper.firstElementChild;

    // Afficher immédiatement
    alertPlaceholder.appendChild(alertElement);

    // Attendre 2 secondes puis supprimer
    setTimeout(function() {
        alertElement.remove();
    }, 2000);
}


function setupUI(){
  const token = localStorage.getItem("token")
  const loginBtn = document.getElementById("login-btn")
  const logoutDiv = document.getElementById("logout-div")
  const registerBtn = document.getElementById("register-btn")
  const createPostBtn = document.getElementById("add-btn")
  const editButton1 = document.getElementById("editButton")
  const deleteButton1 = document.getElementById("deleteButton")
  if (token == null){  // user not logged in
     loginBtn.style.display = "inline-block"
     registerBtn.style.display = "inline-block"
     logoutDiv.style.display = "none"
     if(createPostBtn != null)
     {
     createPostBtn.style.display = "none"
     }
     if(editButton1 != null)
     {
     editButton1.style.display = "none"
     }
     if(deleteButton1 != null)
     {
     deleteButton1.style.display = "none"
     }

  }else{  // for logged in user
     loginBtn.style.display = "none"
     registerBtn.style.display = "none"
     logoutDiv.style.display = "inline-block"

     if(editButton1 != null)
     {
     editButton1.style.display = "inline-block"
     }
     if(createPostBtn != null)
     {
     createPostBtn.style.display = "inline-block"
     }
     if(deleteButton1 != null)
     {
     deleteButton1.style.display = "inline-block"
     }
     const user = getCurrentUser()
     document.getElementById("nav-username").innerHTML = user.username
     document.getElementById("nav-userimage").src = user.profile_image
  }  
}



function getCurrentUser(){
  let user = null
  const storageUser = localStorage.getItem("user")
  
  if (storageUser != null){
     user = JSON.parse(storageUser)
  }

  return user
}

function editPostBtnClicked(postObject){
  let post = JSON.parse(decodeURIComponent(postObject))
  console.log(post)
  document.getElementById("post-modal-submit-btn").innerHTML = "Update"
  document.getElementById("post-id-input").value = post.id
  document.getElementById("Post-modal-title").innerHTML = "Edit post"
  document.getElementById("post-title-input").value = post.title
  document.getElementById("post-body-input").value = post.body
  let postModal = document.getElementById("create-post-modal");
  postModal.showModal();
}

function closeCreatePostModal() {
    document.getElementById("create-post-modal").close();
}


function addBtnClicked(){

  document.getElementById("post-modal-submit-btn").innerHTML = "Create"
  document.getElementById("post-id-input").value = ""
  document.getElementById("Post-modal-title").innerHTML = "Create new post"
  document.getElementById("post-title-input").value = ""
  document.getElementById("post-body-input").value = ""
  let postModal = document.getElementById("create-post-modal");
  postModal.showModal();
}


function deletePostBtnClicked(postObject) {
    
    const isConfirmed = confirm("Are you sure you want to delete this post?");
    if (!isConfirmed) {
       return;
    }
    let post = JSON.parse(decodeURIComponent(postObject));

    const token = localStorage.getItem("token");
    const url = `${baseUrl}/posts/${post.id}`;

    axios.delete(url, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })
    .then((response) => {
        showSuccessAlert("Post deleted successfully!");
        getPosts();
    })
    .catch((error) => {
        console.log(error.response?.data);
        const message = error.response?.data?.message || "Error deleting post";
        showSuccessAlert(message);
    });
}

function CreateNewPostClicked(){
  let postId = document.getElementById("post-id-input").value
  let isCreate = postId == null || postId == ""
  
  const title = document.getElementById("post-title-input").value
  const body = document.getElementById("post-body-input").value
  const image = document.getElementById("post-image-input").files[0]
  const token = localStorage.getItem("token")
  let formData = new FormData()
  formData.append("body", body)
  formData.append("title", title)
  formData.append("image", image)

  let url = ``
  const headers = {
      "authorization" : `Bearer ${token}`
  }
  
  if (isCreate)
  {
     url = `${baseUrl}/posts`
  }
  else{
     formData.append("_method", "put")
     url = `${baseUrl}/posts/${postId}`
  }

     axios.post(url , formData, {
       headers: headers
     })
     .then((response) => {
       const modal = document.getElementById("create-post-modal");
       modal.close();
       showSuccessAlert("post added successfully !")
     }) 
     .catch((error) => {
       const message = error.response.data.message
       showSuccessAlert(message , "danger")
     });
  
}


function userClicked(userId){

  window.location = `profile.html?userid=${userId}`
}


function profileClicked(){
  const user = getCurrentUser()
  const userId = user.id
  window.location = `profile.html?userid=${userId}`
}