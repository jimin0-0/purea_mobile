document.addEventListener('DOMContentLoaded', function () {
  const menuBtn = document.getElementById('menu_btn');
  const sideMenu = document.getElementById('sideMenu');
  const closeBtn = document.getElementById('close_btn');

  // 메뉴 열기
  menuBtn.addEventListener('click', () => {
    sideMenu.classList.add('active');
    overlay.classList.add('active');
  });

  // 메뉴 닫기
  closeBtn.addEventListener('click', () => {
    sideMenu.classList.remove('active');
    overlay.classList.remove('active');
  });



  // 아코디언 기능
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


  const overlay = document.querySelector('.side_overlay');

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      sideMenu.classList.remove('active');
      overlay.classList.remove('active');
    }


  });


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



  // 상품탭, 필터

   const filterToggle = document.getElementById("filterToggle");
    const filterList = document.getElementById("filterList");

    filterToggle.addEventListener("click", () => {
      filterList.classList.toggle("show");
    });

    document.addEventListener("click", (e) => {
      if (!filterToggle.contains(e.target) && !filterList.contains(e.target)) {
        filterList.classList.remove("show");
      }
    });


    const tabs = document.querySelectorAll("#productTabs li");
    tabs.forEach(tab => {
      tab.addEventListener("click", () => {
        tabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
      });
    });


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

// 이미지 클릭


document.querySelectorAll('.toggle-img').forEach(img => {
  const original = img.dataset.original;
  const hover = img.dataset.hover;

  img.addEventListener('click', () => {
    img.src = hover;

    setTimeout(() => {
      img.src = original;
    }, 1000); 
  });
});



