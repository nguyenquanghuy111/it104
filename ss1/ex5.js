const response = {
  data: {
    id: 1,
    title: "Destructuring in JavaScript",
    author: {
      name: "Dev",
      email: "Dev@gmail.com",
    },
  },
};
function extractData({ data }) {
  // Dùng destructuring để lấy title và author từ data
  const { title, author } = data;
  // Dùng destructuring để lấy name và email từ author
  const { name: authorName, email: authorEmail } = author;
  // In ra các giá trị
  console.log("Title :", title);
  console.log("Author :", author); // là object
  console.log("AuthorName:", authorName);
  console.log("AuthorEmail:", authorEmail);
}
// Gọi hàm
extractData(response);
