setupUI()
getUser()
getPosts()

function getCurrentUserId(){
    const urlParams = new URLSearchParams(window.location.search)
    const id = urlParams.get("userid")
    return id
}
function getUser(){
    const id = getCurrentUserId()
    axios.get(`${baseUrl}/users/${id}`)
    .then(response => {
        console.log(response.data)
        const user = response.data.data
        document.getElementById("main-info-image").src = user.profile_image
        document.getElementById("main-info-email").innerHTML = user.email
        document.getElementById("main-info-name").innerHTML = user.name
        document.getElementById("main-info-username").innerHTML = user.username
        document.getElementById("name-posts").innerHTML = `${user.username}'s`
        document.getElementById("post-count").innerHTML = user.posts_count
        document.getElementById("comment-count").innerHTML = user.comments_count
    })
}

function getPosts() {
    const id = getCurrentUserId()
    axios.get(`${baseUrl}/users/${id}/posts`)
    .then(response => {

      let posts = response.data.data;
      document.getElementById("user-posts").innerHTML = ""

      for (let post of posts) {
            const author = post.author
            let postTitle = ""
            
         // show or hide edit btn
         let user = getCurrentUser()
         let isMyPost = user != null && post.author.id == user.id
         let editBtnContent = ``
         let deleteBtnContent = ``
         if (isMyPost){
            editBtnContent = `<button type="button" class="btn-solid theme-secondary" style="me-3" onclick="editPostBtnClicked('${encodeURIComponent(JSON.stringify(post))}')" id="editButton">edit</button>`
            deleteBtnContent = `<button type="button" class="btn-solid theme-danger" onclick="deletePostBtnClicked('${encodeURIComponent(JSON.stringify(post))}')" id="deleteButton">delete</button>`
       }
            let content = `
                <div class="card shadow my-5">

                    <div class="card-header">
                      <div>
                        <img src="${post.author.profile_image}" class="rounded-circle border p-1" style="width:40px;height:40px;">
                        <b class="ms-2">${post.author.username}</b>
                      </div>

                      <div>
                       ${editBtnContent}
                       ${deleteBtnContent}
                      </div>
                      </div>

                    <div class="card-body" onclick="postClicked(${post.id})">

                        <img src="${post.image}" class="rounded-3 img-fluid">
                        <h6 class="mt-2">${post.created_at}</h6>
                        <h5 class="mt-2">${post.title}</h5>

                        <p>${post.body}</p>

                        <hr>
                        <div>
                         <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-pen" viewBox="0 0 16 16">
                          <path d="m13.498.795.149-.149a1.207 1.207 0 1 1 1.707 1.708l-.149.148a1.5 1.5 0 0 1-.059 2.059L4.854 14.854a.5.5 0 0 1-.233.131l-4 1a.5.5 0 0 1-.606-.606l1-4a.5.5 0 0 1 .131-.232l9.642-9.642a.5.5 0 0 0-.642.056L6.854 4.854a.5.5 0 1 1-.708-.708L9.44.854A1.5 1.5 0 0 1 11.5.796a1.5 1.5 0 0 1 1.998-.001m-.644.766a.5.5 0 0 0-.707 0L1.95 11.756l-.764 3.057 3.057-.764L14.44 3.854a.5.5 0 0 0 0-.708z"/>
                         </svg>
                         <span>
                          (${post.comments_count}) comments
                          <span id="post-tags-${post.id}">


                          </span> 
                         </span>
                        </div>
                    </div>
                </div>
            `;

            document.getElementById("user-posts").innerHTML += content;
            const currentPostTagsId = `post-tags-${post.id}`
            document.getElementById(currentPostTagsId).innerHTML = ""

            for(tag of post.tags)
            {
              let tagsContent = `
                   <span>
                      <button class="btn btn-sm rounded-5" style="background:gray;color:white">${tag.name}</button>
                   </span>

              `
              document.getElementById(currentPostTagsId).innerHTML += tagsContent
            }
        }
    });
}