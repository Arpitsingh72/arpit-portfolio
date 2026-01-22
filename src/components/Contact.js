import React, { useState } from 'react';
import { Mail, Phone, Linkedin, Github, Send } from 'lucide-react';
import '../styles/Contact.scss';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
  e.preventDefault();

  emailjs.send(
    'service_pooxx3v',
    'template_pcyfhph', 
    {
      from_name: formData.name,
      from_email: formData.email,
      message: formData.message,
    },
     'ws7lG3IrL4o1QhO__'  
  )
  .then(() => {
    setIsSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setIsSubmitted(false), 3000);
  })
  .catch((err) => {
    console.error(err);
    alert('Failed to send message');
  });
};

  const contactInfo = [
    {
      icon: <Mail size={24} />,
      label: 'Email',
      value: 'arpitsingh888167@gmail.com',
      link: 'mailto:arpitsingh888167@gmail.com'
    },
    {
      icon: <Phone size={24} />,
      label: 'Phone',
      value: '+91 7355717955',
      link: 'tel:+917355717955'
    },
    {
      icon: <Linkedin size={24} />,
      label: 'LinkedIn',
      value: 'arpit72',
      link: 'https://www.linkedin.com/in/arpit72/'
    },
    {
      icon: <Github size={24} />,
      label: 'GitHub',
      value: 'Arpitsingh72',
      link: 'https://github.com/Arpitsingh72'
    }
  ];

  return (
    <section id="contact" className="contact">
      <div className="contact-container">
        <div className="section-header">
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            Let's discuss your next project or opportunity
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <h3 className="contact-info-title">Contact Information</h3>
            <p className="contact-info-description">
              Feel free to reach out for collaborations, job opportunities, or just to say hello!
            </p>
            <div className="contact-items">
              {contactInfo.map((item, index) => (
                <a key={index} href={item.link} className="contact-item" target="_blank" rel="noopener noreferrer">
                  <div className="contact-icon">{item.icon}</div>
                  <div className="contact-details">
                    <span className="contact-label">{item.label}</span>
                    <span className="contact-value">{item.value}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="contact-form-wrapper">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name" className="form-label">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Your name"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email" className="form-label">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="your.email@example.com"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="message" className="form-label">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="form-textarea"
                  placeholder="Your message..."
                  rows="5"
                  required
                ></textarea>
              </div>
              <button type="submit" className="form-submit" disabled={isSubmitted}>
                {isSubmitted ? 'Message Sent!' : (
                  <>
                    <Send size={20} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;