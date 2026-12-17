import "./Card.css";

const Cards = () => {
  const products = [
    {
      id: 1,
      title: "Laptop",
      price: 500,
      image: "https://img.aloghesti.com/insecure/rs:fit:1024:0/aHR0cHM6Ly9hZ3N0YXRpY3MtcHVibGljLmFsb2doZXN0aS5jb20vMjAyNi8wNS9sZW5vdm8tbG9xLTE1LWpwZy4td2VicC0xNzc3ODA5MDk5LndlYnA.webp"
    },
    {
      id: 2,
      title: "Phone",
      price: 300,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4817rA0X9TntcE9amYgtd3HJ9W4e4XTzX4RkLOrZrog&s"
    },
    {
      id: 3,
      title: "Watch",
      price: 100,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfinOKwMQxhcWqFljy56yPTMnvcn3DAQUgQ7hqaj9Onw&s=10"
    }
  ];

  return (
    <section className="container py-4" id="about">

      <h2>Our Products</h2>

      <div className="cards">

        {products.map((item) => (
          <div className="card" key={item.id}>

            <img src={item.image} alt={item.title} />

            <h3>{item.title}</h3>

            <p>Price: ${item.price}</p>

          </div>
        ))}

      </div>

    </section>
  );
};

export default Cards;