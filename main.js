
let upload = document.querySelector('#input-file');
let iname = document.querySelector('#input-name')
let email = document.querySelector('#input-email')
let git = document.querySelector('#input-git')

let fileBox = document.querySelector('.file__box')
let fileBoxIcon = document.querySelector('.file__box__icon')
let fileBoxSpan =  document.querySelector('.file__box__span')

let errorFile = document.querySelector('.error__message__file')
let errorFileDefault = errorFile.innerHTML;
let errorFileIcon = document.querySelector('.info-icon');

let errorName = document.querySelector('.error__message__name')
let errorEmail = document.querySelector('.error__message__email')
let errorGit = document.querySelector('.error__message__git')

let submitBtn = document.querySelector('input[type=submit]')

let fileState = false;
let nameState = false;
let emailState = false;
let gitState = false;

let clearBtn;
let changeBtn;



/* Drag and Drop Functionality Sourced from MDN(https://developer.mozilla.org/en-US/docs/Web/API/HTML_Drag_and_Drop_API/File_drag_and_drop)*/

let dropZone = document.getElementById('dropzone');

dropZone.addEventListener('drop', (e) => {
  e.preventDefault();
  dropZone.classList.remove('dragover');
  checkInput(e.dataTransfer.files[0], 'file');
});
window.addEventListener("drop", (e) => {
  if ([...e.dataTransfer.items].some((item) => item.kind === "file")) {
    e.preventDefault();
  }
});
dropZone.addEventListener("dragover", (e) => {
  const fileItems = [...e.dataTransfer.items].filter(
    (item) => item.kind === "file",
  );
  if (fileItems.length > 0) {
    e.preventDefault();
    if (fileItems.some((item) => item.type.startsWith("image/"))) {
      e.dataTransfer.dropEffect = "copy";
    } else {
      e.dataTransfer.dropEffect = "none";
    }
  }
});

window.addEventListener("dragover", (e) => {
  const fileItems = [...e.dataTransfer.items].filter(
    (item) => item.kind === "file",
  );
  if (fileItems.length > 0) {
    e.preventDefault();
    if (!dropZone.contains(e.target)) {
      e.dataTransfer.dropEffect = "none";
    }
  }
});



/* Now the normal event listeners */

upload.addEventListener('change', (e)=> {
  console.log(e.target.files)
  checkInput(e.target.files[0],'file');
})
iname.addEventListener('keyup', (e) =>{
  checkInput(e.target, 'name');
})
git.addEventListener('keyup', (e) =>{
  checkInput(e.target, 'git');
})
email.addEventListener('keyup', (e) =>{
  checkInput(e.target, 'email');
})

function checkInput(input, type) {
  console.log('The input is a', type)
  if (type == "file") {
    if (input.type === "image/jpeg" || input.type === "image/png" || input.type === "image/jpg") {
      console.log("It is an accepted Image type");
      if (parseInt(input.size / 1000) <= 500) {
        console.log('It is of the right size')

        errorMessage('remove', 'file')
        displayFileUpload(input);
        fileState = true;
      }
      else {
        errorMessage('File too large. Please upload a photo under 500kb.', 'file')
        displayFileUpload(input);
        fileState = false;
      }
    } else {
      errorMessage("Your photo should be JPG(JPEG) or PNG.", 'file')
      console.log(input)
    }
  } else if (type === "name") {
    if (!input.value || input.value.length < 3) {
      errorMessage('A valid name please', type)
      nameState = false;
    } else {
      errorMessage('remove', type)
      nameState = true;
    }
  } else if (type === "git") {
    if (!input.value || input.value.length < 3) {
      errorMessage('Your Git username looks weird!!', type)
      gitState = false;
    } else {
      errorMessage('remove', type)
      gitState = true;
    }
  } else if (type === "email") {
    if (!input.value) {
    errorMessage('Email cannot be empty.', type)
    emailState = false;
    } else if (isValidEmail(input.value) == false) {
      errorMessage('Looks like this is not an email', type)
      emailState = false;
    } else {
      errorMessage('remove', type)
      emailState = true;
    }
  }
}

function errorMessage(message, type) {
  if (type == "file") {
    if (message === "remove") {
      errorFile.innerHTML = errorFileDefault;
      errorFile.classList.remove('error')
    } else {
      errorFile.innerHTML = `${errorFileIcon.outerHTML}<span>${message}</span>`;
      errorFile.classList.add('error')
    }
  } else if (type == "name") {
    if (message === "remove") {
      errorName.innerHTML = '';
      errorName.classList.remove('error')
      iname.classList.remove('error')
    } else {
      errorName.innerHTML = `${errorFileIcon.outerHTML}<span>${message}</span>`;
      errorName.classList.add('error')
      iname.classList.add('error')
    }
  } else if (type == "git") {
    if (message === "remove") {
      errorGit.innerHTML = '';
      errorGit.classList.remove('error')
      git.classList.remove('error')
    } else {
      errorGit.innerHTML = `${errorFileIcon.outerHTML}<span>${message}</span>`;
      errorGit.classList.add('error')
      git.classList.add('error')
    }
  } else if (type == "email") {
    if (message === "remove") {
      errorEmail.innerHTML = '';
      errorEmail.classList.remove('error')
      email.classList.remove('error')
    } else {
      errorEmail.innerHTML = `${errorFileIcon.outerHTML}<span>${message}</span>`;
      errorEmail.classList.add('error')
      email.classList.add('error')
    }
  }
}

function displayFileUpload(input) {
  fileBoxIcon.src = URL.createObjectURL(input);
  fileBoxSpan.innerHTML = `
    <span class="removeImage">Remove image</span>
    <span class="changeImage">Change image</span>
  `;
  fileBoxSpan.classList.add('uploaded')
  clearBtn = document.querySelector(".removeImage");
  changeBtn = document.querySelector(".changeImage");
}

function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
}

submitBtn.addEventListener('click', (e)=> {
  e.preventDefault();
  if (!fileState) {
    errorMessage('Please Upload a JPG or PNG file that is under 500KB.', 'file')
  } 
  if (!nameState) {
    errorMessage("C'mon, Provide a valid name!", 'name')
  } 
  if (!emailState) {
    errorMessage("A valid email please!", 'email')
  } 
  if (!gitState) {
    errorMessage('Your git username should be at least 3 characters.', 'git')
  }
  if (fileState && nameState && emailState && gitState) {
    startTicketStuff();
  }
})

let main = document.querySelector('main')
let article = document.querySelector('article')
let fullName = article.querySelector('.full__name')
let emailAddress = article.querySelector('.email__address')

let ticFullName = article.querySelector('.full__name__ticket')
let ticGitName = article.querySelector('.git__ticket')
let ticketImage = article.querySelector('.avatar')

function startTicketStuff() {
  main.style.display = 'none';
  article.style.display = 'block';
  let nameArray = iname.value.split(' ')
  fullName.innerHTML = (()=> {
    let text =``;
    for(let i=0; i<nameArray.length; i++) {
      text+= ` <span>${nameArray[i]}</span>`
    }
    console.log(nameArray)
    console.log(text)
    return text;
  })()
  emailAddress.textContent = email.value
  ticketImage.src = URL.createObjectURL(upload.files[0])
  ticFullName.textContent = iname.value
  ticGitName.textContent = (()=>{
    let usr;
    if (!(git.value.startsWith('@'))) {
      usr = '@'+ git.value
    } else {
      usr = git.value
    }
    console.log(usr)
    return usr
  })()

  // Generate a random ticket ID
  let ticketId = Math.floor(Math.random() * 100000).toString().padStart(5, '0');
  document.querySelector('.ticket__content__id').textContent = '#' + ticketId;
}

/* File Upload Display Functionality */
setInterval(() => {
  clearBtn = document.querySelector(".removeImage");
  changeBtn = document.querySelector(".changeImage");
  // const clearBtn = document.querySelector(".removeImage");
  if (clearBtn) {
    clearBtn.addEventListener("click", (e) => {
      e.preventDefault();
      console.log("Clear button clicked");
      URL.revokeObjectURL(fileBoxIcon.src);
      fileBoxIcon.src = "./assets/images/icon-upload.svg";
      fileBoxSpan.innerHTML = "Drag and drop or click to upload";
      fileBoxSpan.classList.remove("uploaded");
      upload.value = "";
      fileState = false;
      errorMessage('remove', 'file')
    });
  }
  
  
  // const changeBtn = document.querySelector(".changeImage");
  if (changeBtn) {
    changeBtn.addEventListener("click", () => {
      upload.click();
    });
  }
  /* End of File Upload Display Functionality */
}, 100);
