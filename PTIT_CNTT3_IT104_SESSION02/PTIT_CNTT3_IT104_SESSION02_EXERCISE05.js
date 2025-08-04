
let phoneBooks = [];
const addContact = (name, phone, email) => {
  const contact = {
    name,
    phone,
    email
  };
  phoneBooks.push(contact);
};

const displayContact = () => {
  console.log("Danh bạ liên hệ:");
  phoneBooks.forEach((contact, index) => {
    console.log(`${index + 1}. Tên: ${contact.name}, SĐT: ${contact.phone}, Email: ${contact.email}`);
  });
};
addContact("Nguyễn Văn A", "0123456789", "nguyenvana@gmail.com");
addContact("Trần Thị B", "0987654321", "tranthib@gmail.com");
displayContact();
