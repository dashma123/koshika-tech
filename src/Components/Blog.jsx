import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Blog.css";

// Array containing all blog posts data
const blogs = [
  
  {
    id: "user-friendly-software",
    title: "User-Friendly Software",
    description: "In today's digital world, software is at the core of almost every business operation, from customer interactions to internal workflows. But not all software is created equal. When software is intuitive and user-friendly, it empowers employees to perform their tasks efficiently, increases customer satisfaction, and ultimately contributes to a compan ..."

  },
  {
    id: "custom-software-development",
    title: "Custom Software Development",
    description: "In the digital age, having an online presence is no longer optional for businesses—it's essential. A website acts as a digital storefront that is open 24/7, offering information, products, and services to potential customers. This platform not only helps businesses establish credibility but also connects them to a global audience, driving growth an ..."
  },
  {
    id: "website-in-business",
    title: "Website in Business",
    description: "In the digital age, having an online presence is no longer optional for businesses—it's essential. A website acts as a digital storefront that is open 24/7, offering information, products, and services to potential customers. This platform not only helps businesses establish credibility but also connects them to a global audience, driving growth an ..."
  },
  {
    id: "future-of-ai-in-nepal",
    title: "Future of AI in Nepal",
    description: "Artificial Intelligence (AI) is transforming industries around the world, and Nepal is no exception. From healthcare to agriculture, education, and beyond, AI holds immense potential to drive progress in Nepal. Although the country faces challenges in technology adoption and infrastructure, the growing interest in AI among young entrepreneurs, rese ..."
  },
  {
    id: "10-best-web-design-companies",
    title: "Top Web Design Companies in Nepal",
    description: "A website is the digital face of your business — it builds credibility, connects with customers, and drives growth. In Nepal, especially Kathmandu, the demand for high-performing, responsive, and SEO-optimized websites is growing rapidly. Choosing the right web design company is critical to ensuring your brand makes a lasting online impact. This bl ..."
  }

];

const Blog = () => {
  // Keeps track of which blog is currently being displayed (starts at 0)
  const [active, setActive] = useState(0);

  return (
    <section className="blog-section">
      <div className="blog-card">
        <div className="blog-card-inner">
          <div className="blog-card-title">
            <h3>{blogs[active].title}</h3>
          </div>
          
          <div className="blog-card-content">
            <p>{blogs[active].description}</p>
            <Link to={`/blog/${blogs[active].id}`} className="blog-button">
              Read more →
            </Link>
          </div>
        </div>
      </div>

      {/* Pagination lines - clicking each line switches to that blog */}
      <div className="blog-lines">
        {blogs.map((_, index) => (
          <span
            key={index}
            className={`blog-line ${active === index ? "active" : ""}`}
            onClick={() => setActive(index)}
          ></span>
        ))}
      </div>
    </section>
  );
};

export default Blog;