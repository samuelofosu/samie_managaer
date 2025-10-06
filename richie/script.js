// // // js/script.js

// // // ---------- FILE MANAGEMENT ----------
// // let files = JSON.parse(localStorage.getItem("files")) || [];

// // function renderFiles() {
// //   const fileContainer = document.getElementById("fileContainer");
// //   if (!fileContainer) return;

// //   if (files.length === 0) {
// //     fileContainer.innerHTML = "<p class='empty'>No files uploaded yet.</p>";
// //     return;
// //   }

// //   fileContainer.innerHTML = files
// //     .map(
// //       (f, i) => `
// //       <div class="file-card">
// //         <div class="file-icon"><i class="ri-file-2-line"></i></div>
// //         <div class="file-name">${f.name}</div>
// //         <div class="file-actions">
// //           <button onclick="shareFile(${i})" title="Share"><i class="ri-share-line"></i></button>
// //           <button onclick="renameFile(${i})" title="Rename"><i class="ri-edit-line"></i></button>
// //           <button onclick="deleteFile(${i})" title="Delete"><i class="ri-delete-bin-6-line"></i></button>
// //         </div>
// //       </div>`
// //     )
// //     .join("");
// // }

// // function uploadFile(e) {
// //   const file = e.target.files[0];
// //   if (!file) return;

// //   files.push({
// //     name: file.name,
// //     shared: false,
// //     deleted: false,
// //   });

// //   localStorage.setItem("files", JSON.stringify(files));
// //   renderFiles();
// // }

// // function deleteFile(index) {
// //   files[index].deleted = true;
// //   localStorage.setItem("files", JSON.stringify(files));
// //   renderFiles();
// // }

// // function shareFile(index) {
// //   files[index].shared = !files[index].shared;
// //   localStorage.setItem("files", JSON.stringify(files));
// //   renderFiles();
// // }

// // function renameFile(index) {
// //   const newName = prompt("Enter new name:", files[index].name);
// //   if (newName) {
// //     files[index].name = newName;
// //     localStorage.setItem("files", JSON.stringify(files));
// //     renderFiles();
// //   }
// // }

// // // ---------- PROFILE MANAGEMENT ----------
// // function initProfileData() {
// //   const profilePic = localStorage.getItem("profilePic");
// //   const profileName = localStorage.getItem("profileName");
// //   const profileImgEl = document.getElementById("profileImage");
// //   const profileNameEl = document.getElementById("profileName");

// //   if (profilePic && profileImgEl) profileImgEl.src = profilePic;
// //   if (profileName && profileNameEl) profileNameEl.textContent = profileName;
// // }

// // function updateProfileName() {
// //   const newName = document.getElementById("nameInput").value;
// //   localStorage.setItem("profileName", newName);
// //   alert("Profile name updated!");
// // }

// // function updateProfilePic(e) {
// //   const file = e.target.files[0];
// //   if (!file) return;

// //   const reader = new FileReader();
// //   reader.onload = function (event) {
// //     localStorage.setItem("profilePic", event.target.result);
// //     document.getElementById("profilePreview").src = event.target.result;
// //     alert("Profile picture updated!");
// //   };
// //   reader.readAsDataURL(file);
// // }

// // // ---------- SEARCH FUNCTION ----------
// // function searchFiles() {
// //   const query = document.getElementById("searchInput").value.toLowerCase();
// //   const fileContainer = document.getElementById("fileContainer");

// //   const filtered = files.filter(
// //     (f) => f.name.toLowerCase().includes(query) && !f.deleted
// //   );

// //   if (filtered.length === 0) {
// //     fileContainer.innerHTML = "<p class='empty'>No matching files found.</p>";
// //     return;
// //   }

// //   fileContainer.innerHTML = filtered
// //     .map(
// //       (f, i) => `
// //       <div class="file-card">
// //         <div class="file-icon"><i class="ri-file-2-line"></i></div>
// //         <div class="file-name">${f.name}</div>
// //         <div class="file-actions">
// //           <button onclick="shareFile(${i})"><i class="ri-share-line"></i></button>
// //           <button onclick="renameFile(${i})"><i class="ri-edit-line"></i></button>
// //           <button onclick="deleteFile(${i})"><i class="ri-delete-bin-6-line"></i></button>
// //         </div>
// //       </div>`
// //     )
// //     .join("");
// // }

// // ---------- INIT ----------
// // document.addEventListener("DOMContentLoaded", () => {
// //   renderFiles();
// // });


// const fileInput = document.getElementById('fileInput');
// const fileGrid = document.querySelector('.file-grid');
// let uploadedFiles = JSON.parse(localStorage.getItem('uploadedFiles')) || [];

// // 🧠 Load saved files on page load
// window.addEventListener('DOMContentLoaded', () => {
//   uploadedFiles.forEach(file => createFileCard(file));
// });

// // 📤 Handle file upload
// fileInput.addEventListener('change', (event) => {
//   const files = Array.from(event.target.files);

//   files.forEach(file => {
//     const reader = new FileReader();
//     reader.onload = (e) => {
//       const fileData = {
//         name: file.name,
//         type: file.type,
//         url: e.target.result
//       };

//       uploadedFiles.push(fileData);
//       createFileCard(fileData);
//       saveToLocalStorage();
//     };
//     reader.readAsDataURL(file);
//   });

//   fileInput.value = '';
// });

// // 🗂️ Create file card UI
// function createFileCard(file) {
//   const fileCard = document.createElement('div');
//   fileCard.classList.add('file-card');

//   // Determine icon based on file type
//   let icon = 'fa-file';
//   if (file.type.startsWith('image/')) icon = 'fa-file-image';
//   else if (file.type.startsWith('video/')) icon = 'fa-file-video';
//   else if (file.type.includes('pdf')) icon = 'fa-file-pdf';
//   else if (file.type.includes('word')) icon = 'fa-file-word';
//   else if (file.type.includes('excel')) icon = 'fa-file-excel';
//   else if (file.type.includes('text')) icon = 'fa-file-alt';

//   fileCard.innerHTML = `
//     <div class="file-icon"><i class="fas ${icon}"></i></div>
//     <div class="file-name">${file.name}</div>
//     <div class="file-actions">
//       <button class="view-btn" data-url="${file.url}" data-type="${file.type}">
//         <i class="fas fa-eye"></i>
//       </button>
//       <a href="${file.url}" download="${file.name}" class="download-btn">
//         <i class="fas fa-download"></i>
//       </a>
//       <button class="delete-btn" data-name="${file.name}">
//         <i class="fas fa-trash"></i>
//       </button>
//     </div>
//   `;

//   fileGrid.appendChild(fileCard);
// }

// // 🗑️ Delete file
// document.addEventListener('click', (e) => {
//   if (e.target.closest('.delete-btn')) {
//     const name = e.target.closest('.delete-btn').dataset.name;
//     uploadedFiles = uploadedFiles.filter(file => file.name !== name);
//     saveToLocalStorage();
//     e.target.closest('.file-card').remove();
//   }
// });

// // 👁️ View file
// document.addEventListener('click', (e) => {
//   const viewBtn = e.target.closest('.view-btn');
//   if (viewBtn) {
//     const fileURL = viewBtn.dataset.url;
//     const fileType = viewBtn.dataset.type;

//     if (fileType.startsWith('image/') || fileType === 'application/pdf') {
//       window.open(fileURL, '_blank');
//     } else {
//       alert('Preview not supported for this file type. Please download instead.');
//     }
//   }
// });

// // 💾 Save to localStorage
// function saveToLocalStorage() {
//   localStorage.setItem('uploadedFiles', JSON.stringify(uploadedFiles));
// }


// // script.js

// document.addEventListener("DOMContentLoaded", () => {
//   const fileGrid = document.querySelector(".file-grid");

//   // Simulated uploaded files (you’ll replace this later with real uploads)
//   const files = [
//     { name: "project.docx", url: "files/project.docx" },
//     { name: "design.png", url: "files/design.png" },
//     { name: "report.pdf", url: "files/report.pdf" },
//   ];

//   // Function to render files
//   function renderFiles() {
//     fileGrid.innerHTML = ""; // clear existing
//     files.forEach((file, index) => {
//       const card = document.createElement("div");
//       card.classList.add("file-card");
//       card.innerHTML = `
//         <div class="file-name">${file.name}</div>
//         <div class="file-actions">
//           <button class="download-btn" data-index="${index}">
//             <i class="fas fa-download"></i> Download
//           </button>
//           <button class="delete-btn" data-index="${index}">
//             <i class="fas fa-trash"></i> Delete
//           </button>
//         </div>
//       `;
//       fileGrid.appendChild(card);
//     });
//   }

//   // Initial render
//   renderFiles();

//   // Download handler
//   fileGrid.addEventListener("click", (e) => {
//     if (e.target.closest(".download-btn")) {
//       const index = e.target.closest(".download-btn").dataset.index;
//       const file = files[index];
//       const a = document.createElement("a");
//       a.href = file.url;
//       a.download = file.name;
//       a.click();
//     }
//   });

//   // Delete handler
//   fileGrid.addEventListener("click", (e) => {
//     if (e.target.closest(".delete-btn")) {
//       const index = e.target.closest(".delete-btn").dataset.index;
//       files.splice(index, 1); // remove from array
//       renderFiles(); // re-render UI
//     }
//   });
// });


// script.js
document.addEventListener("DOMContentLoaded", () => {
  const fileGrid = document.querySelector(".file-grid");
  const uploadInput = document.createElement("input");
  uploadInput.type = "file";
  uploadInput.multiple = true;

  const uploadBtn = document.querySelector(".upload-btn"); // Make sure your upload button has this class

  let files = [
    { name: "project.docx", url: "files/project.docx" },
    { name: "design.png", url: "files/design.png" },
    { name: "report.pdf", url: "files/report.pdf" },
  ];

  // Render files to UI
  function renderFiles() {
    fileGrid.innerHTML = "";
    files.forEach((file, index) => {
      const card = document.createElement("div");
      card.classList.add("file-card");
      card.innerHTML = `
        <div class="file-name" contenteditable="false">${file.name}</div>
        <div class="file-actions">
          <button class="rename-btn" data-index="${index}">Rename</button>
          <button class="download-btn" data-index="${index}">Download</button>
          <button class="delete-btn" data-index="${index}">Delete</button>
        </div>
      `;
      fileGrid.appendChild(card);
    });
  }

  // Initial render
  renderFiles();

  // Upload files
  uploadBtn.addEventListener("click", () => {
    uploadInput.click();
  });

  uploadInput.addEventListener("change", (e) => {
    const uploadedFiles = Array.from(e.target.files);
    uploadedFiles.forEach((file) => {
      const url = URL.createObjectURL(file);
      files.push({ name: file.name, url });
    });
    renderFiles();
  });

  // Handle actions
  fileGrid.addEventListener("click", (e) => {
    const downloadBtn = e.target.closest(".download-btn");
    const deleteBtn = e.target.closest(".delete-btn");
    const renameBtn = e.target.closest(".rename-btn");

    if (downloadBtn) {
      const index = downloadBtn.dataset.index;
      const file = files[index];
      const a = document.createElement("a");
      a.href = file.url;
      a.download = file.name;
      a.click();
    }

    if (deleteBtn) {
      const index = deleteBtn.dataset.index;
      files.splice(index, 1);
      renderFiles();
    }

    if (renameBtn) {
      const index = renameBtn.dataset.index;
      const fileCard = renameBtn.closest(".file-card");
      const fileNameDiv = fileCard.querySelector(".file-name");

      if (fileNameDiv.isContentEditable) {
        // Save renamed file
        fileNameDiv.contentEditable = false;
        files[index].name = fileNameDiv.textContent.trim();
        renameBtn.textContent = "Rename";
      } else {
        // Enable editing
        fileNameDiv.contentEditable = true;
        fileNameDiv.focus();
        renameBtn.textContent = "Save";
      }
    }
  });
});

// Save file to localStorage
//  saveFile(file) {
//   let files = JSON.parse(localStorage.getItem("files")) || [];
//   files.push(file);
//   locafunctionlStorage.setItem("files", JSON.stringify(files));
// }

// Profile Picture Upload
const profileUpload = document.getElementById("profileUpload");
const profileImage = document.getElementById("profileImage");

// Load saved profile (from localStorage)
const savedProfile = localStorage.getItem("profileImage");
if (savedProfile) {
  profileImage.src = savedProfile;
}

profileUpload.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = () => {
      profileImage.src = reader.result;
      // Save to localStorage
      localStorage.setItem("profileImage", reader.result);
    };
    reader.readAsDataURL(file);
  }
});

// Save file to localStorage
function saveFile(file) {
  let files = JSON.parse(localStorage.getItem("files")) || [];
  files.push(file);
  localStorage.setItem("files", JSON.stringify(files));
}
const clearSearch = document.getElementById('clearSearch');
if (clearSearch) {
  clearSearch.addEventListener('click', () => {
    searchBar.value = '';
    searchBar.dispatchEvent(new Event('input')); // reset file view
  });
}
