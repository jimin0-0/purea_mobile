document.addEventListener('DOMContentLoaded', function () {
 const menuBtn = document.getElementById('menu_btn');
  const sideMenu = document.getElementById('sideMenu');
  const closeBtn = document.getElementById('close_btn');
  const overlay = document.querySelector('.side_overlay');

  // 메뉴 열기
  menuBtn.addEventListener('click', () => {
    overlay.classList.add('active');
    setTimeout(() => {
      sideMenu.classList.add('active');
    }, 3); 
  });

  // 메뉴 닫기
  function closeMenu() {
    sideMenu.classList.remove('active');
    setTimeout(() => {
      overlay.classList.remove('active');
    }, 200);
  }

  closeBtn.addEventListener('click', closeMenu);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      closeMenu();
    }
  });

  const accordions = document.querySelectorAll('.accordion');
  accordions.forEach(btn => {
    btn.addEventListener('click', () => {
      const submenu = btn.nextElementSibling;
      const icon = btn.querySelector('i');

      if (submenu?.classList.contains('submenu')) {
        accordions.forEach(otherBtn => {
          if (otherBtn !== btn) {
            const otherSub = otherBtn.nextElementSibling;
            const otherIcon = otherBtn.querySelector('i');
            otherSub?.classList.remove('open');
            otherBtn.classList.remove('active');
            otherIcon?.classList.replace('fa-chevron-up', 'fa-chevron-down');
          }
        });

        submenu.classList.toggle('open');
        btn.classList.toggle('active');
        icon?.classList.toggle('fa-chevron-down');
        icon?.classList.toggle('fa-chevron-up');
      }
    });
  });




//비쥬얼메인

const slides = document.querySelectorAll('.visual_main li');
const pagination = document.querySelector('.pagination');
let current = 0;


slides.forEach((_, idx) => {
  const dot = document.createElement('div');
  dot.classList.add('dot');
  if (idx === 0) dot.classList.add('active');
  dot.addEventListener('click', () => {
    goToSlide(idx);
  });
  pagination.appendChild(dot);
});

function goToSlide(index) {
  slides[current].classList.remove('active');
  pagination.children[current].classList.remove('active');
  current = index;
  slides[current].classList.add('active');
  pagination.children[current].classList.add('active');
}


setInterval(() => {
  let next = (current + 1) % slides.length;
  goToSlide(next);
}, 8000);



//찜버튼

const cartBoxes = document.querySelectorAll('.best_icon.test');

cartBoxes.forEach(cartBox => {

  cartBox.addEventListener('click', (e) => {
    const isWish = e.target.closest('.wish_icon');
    if (!isWish) {
      cartBox.classList.toggle('active');
    }
  });
});


 const hearts = document.querySelectorAll(".wish_icon i");

  hearts.forEach(function (heart) {
    heart.addEventListener("click", function () {
      this.classList.toggle("fa-regular");
      this.classList.toggle("fa-solid");
      this.classList.toggle("active");
    });
  });


//상품 슬라이드

new Swiper(".bestSwiper", {
  slidesPerView: 2, 
  spaceBetween: 10,
  loop: true,
  speed: 1000,

  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },

  scrollbar: {
    el: ".swiper-scrollbar",
    draggable: true,
  },

  breakpoints: {
    768: {
      slidesPerView: 4,
      spaceBetween: 15,
    }
  }
});


// 검색창

  const searchIcon = document.querySelector('.search_icon a');
  const searchLayer = document.getElementById('search_layer');
  const searchCloseBtn = document.querySelector('.search_close');

  searchIcon.addEventListener('click', (e) => {
    e.preventDefault();
    searchLayer.classList.add('active');
  });

  searchCloseBtn.addEventListener('click', () => {
    searchLayer.classList.remove('active');
  });



//리뷰

const reviews = document.querySelectorAll('.review');
const modalCloses = document.querySelectorAll('.review_modal_close');


reviews.forEach(review => {
  review.addEventListener('click', () => {
    const targetId = review.dataset.modal;
    const targetModal = document.getElementById(targetId);
    if (targetModal) {
      targetModal.style.display = 'block';
      document.body.style.overflow = 'hidden';
    }
  });
});


modalCloses.forEach(close => {
  close.addEventListener('click', (e) => {
    const modal = e.target.closest('.review_modal_bg');
    if (modal) {
      modal.style.display = 'none';
      document.body.style.overflow = '';
    }
  });
});


document.querySelectorAll('.review_modal_bg').forEach(modal => {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.style.display = 'none';
      document.body.style.overflow = '';
    }
  });
});


window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.review_modal_bg').forEach(modal => {
      modal.style.display = 'none';
    });
    document.body.style.overflow = '';
  }
});


//스타일링

 const stylingData = [
    {
      img: './images/pro06.jpg',
      title: '스윗 시트러스 퍼퓸',
      price: '₩ 49,000',
      text: '편안한 데님과 셔츠에 어울리는 <span class="highlight">산뜻한 시트러스향</span>'
    },
    { img: './images/pro11.jpg',
      title: '힐링데이 퍼퓸',
      price: '₩ 59,000',
      text: '모던한 자켓룩에 어울리는 <span class="highlight">세련된 우디 머스크향</span>'
    },
    { img: './images/pro04.jpg',
      title: '플로럴 퍼퓸',
      price: '₩ 39,000',
      text: '러블리한 블라우스에 어울리는 <span class="highlight">포근한 프리지아향</span>'
    }
  ];

  const swiper = new Swiper('.styling_swiper', {
    loop: false,
    centeredSlides: true,
    initialSlide: 1,  
    slidesPerView: 'auto',
    spaceBetween: 20,
     navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  }
  });

  const captionTitle = document.querySelector('.caption_title');
  const captionPrice = document.querySelector('.caption_price');
  const captionText = document.querySelector('.caption_text');
  const captionImg = document.querySelector('.st_pro_img img');

  swiper.on('slideChange', () => {
    const realIndex = swiper.realIndex;
    const data = stylingData[realIndex];

    captionTitle.textContent = data.title;
    captionPrice.textContent = data.price;
    captionText.innerHTML = data.text;
    captionImg.src = data.img;
  });



//배너


const imgs = document.querySelectorAll('.banner img');
let currentBn = 0;

function showNextImage() {
  imgs[currentBn].classList.remove('active');
  currentBn = (currentBn + 1) % imgs.length; 
  imgs[currentBn].classList.add('active');
}

imgs[currentBn].classList.add('active');

setInterval(showNextImage, 4000);



//탑버튼, 상담톡

 const chatBtn = document.getElementById('chatBtn');
  const sideChatBtn = document.getElementById('sideChatBtn');
  const chatModal = document.getElementById('chatModal');
  const closeModal = document.getElementById('closeModal');
  const topBtn = document.getElementById('topBtn');

  if (chatBtn) {
    chatBtn.addEventListener('click', () => {
      chatModal.classList.remove('hidden');
    });
  }

  if (sideChatBtn) {
    sideChatBtn.addEventListener('click', () => {
      chatModal.classList.remove('hidden');
    });
  }

  if (closeModal) {
    closeModal.addEventListener('click', () => {
      chatModal.classList.add('hidden');
    });
  }

  if (topBtn) {
    topBtn.addEventListener('click', () => {
      gsap.to(window, {
        duration: 0.5,
        scrollTo: 0
      });
    });
  }


});



