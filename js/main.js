const backToTopBtn = document.getElementById('backToTop');

window.onscroll = function() {
  if ( document.documentElement.scrollTop > 200) {
    backToTopBtn.style.display = "block";
  } else {
    backToTopBtn.style.display = "none";
  }
};

backToTopBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});


// header section
const links = ['Home', 'Contact', 'About Us'];
const navLinks = document.querySelectorAll('nav a');

navLinks.forEach((a, i) => {
  const text = links[i];
  a.textContent = text;
  a.href = `#${text.replace(/\s+/g, '').toLowerCase()}`;
});

document.getElementById('title1').textContent = 'Building Materials';
document.getElementById('title2').textContent = 'Building success, one material at a time.';
const header = document.querySelector('header');
header.setAttribute('id' , 'home');




// About us section
document.getElementById('aboutUS_header').textContent = 'About Us';
const content_about = ['sec1' , 'sec2' , 'sec3']
const h3_content = ['What do we do' , 'What do we offer' , 'Our Services'];
const p_content = ['We are specialized in sourcing and providing high-quality building materials to meet the diverse needs of construction projects, ensuring excellence in every structure we contribute to.' , 'We offer a comprehensive range of top-notch building materials, providing clients with a one-stop solution for their construction needs.','Your one-stop solution for hassle-free project material procurement, providing top-quality materials and expert guidance.'];
content_about.forEach((item , i) => {
  const section = document.querySelector(`.${item}`);
  const img = document.createElement('img');
  img.src = `../assets/images/about${i + 1}.jpg`;
  const h3 = document.createElement('h3');
  h3.textContent = h3_content[i];
  const p = document.createElement('p');
  p.textContent = p_content[i];
  section.append(img , h3 , p);
})
const about = document.getElementsByClassName('aboutUS')[0];
about.setAttribute('id' , 'aboutus')


// Contact Section
document.getElementById('contact_header').textContent='Contact Us';
const labels = ["Name:","Email:","Phone:","Subject:","Message:"];
const inputs_types = ["text" , "email" , "number" , "text" , "text"];
const placeHolders = ["Enter your Name..." , "Enter your Email..." , "Enter your Phone..." , "Subject..." , "Enter your Message..."]

const form = document.getElementsByTagName('form')[0];
labels.forEach((item , i) =>{
  const label = document.createElement('label')
  label.textContent = labels[i];
  const name = document.createElement('input')
  name.type = inputs_types[i];
  name.placeholder = placeHolders[i];
  if (item === "Message:"){
    const textarea = document.createElement('textarea');
    textarea.name = 'message';
    textarea.placeholder = placeHolders[4];
    form.appendChild(label);
    form.appendChild(textarea);
  }else{
    form.appendChild(label);
    form.appendChild(name);
  }
});

const submitBtn = document.createElement('button');
submitBtn.type = 'submit';
submitBtn.textContent = 'Send';
form.appendChild(submitBtn);

const contact = document.getElementsByClassName('contact')[0];
contact.setAttribute('id' , 'contact')

// Footer
const rightSec = document.getElementsByClassName("right-section")[0];
const leftSec = document.getElementsByClassName("left-section")[0];

const para_left = document.createElement('p');
para_left.textContent= "Strong Foundations - High Ambitions";
leftSec.appendChild(para_left);


const para_content = ['P.O.Box 191513 Office 1003, JBC5 Tower, Cluster W Jumeirah Lakes Towers, Dubai, United Arab Emirates.' , 'Phone : (+971) 42 733 799 | Email : info@progetti.me' , 'Copyright© Progetti, 2025. All rights reserved'];

para_content.forEach((text)=>{
  const para = document.createElement('p');
  para.textContent = text;
  rightSec.appendChild(para);
})