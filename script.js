// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', function() {
    // 移动端菜单切换
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            // 切换图标
            const icon = menuToggle.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // 点击导航链接后关闭移动端菜单
    const navLinksItems = document.querySelectorAll('.nav-links a');
    navLinksItems.forEach(link => {
        link.addEventListener('click', function() {
            navLinks.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    // 滚动时改变导航栏样式
    const navbar = document.querySelector('.navbar');

    function updateNavbar() {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
            navbar.style.padding = '0.8rem 0';
        } else {
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
            navbar.style.padding = '1rem 0';
        }
    }

    // 初始化
    updateNavbar();
    window.addEventListener('scroll', updateNavbar);

    // 滚动时高亮当前部分
    const sections = document.querySelectorAll('section[id]');
    const navLinksAll = document.querySelectorAll('.nav-links a');

    function highlightNavLink() {
        let scrollPosition = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinksAll.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightNavLink);

    // 添加滚动动画
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.project-card, .skill-category, .highlight, .timeline-item');

        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;

            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };

    // 初始化动画状态
    const animatedElements = document.querySelectorAll('.project-card, .skill-category, .highlight, .timeline-item');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });

    // 触发初始动画
    setTimeout(animateOnScroll, 300);

    // 滚动时触发动画
    window.addEventListener('scroll', animateOnScroll);

    // 打印简历功能增强
    const printButtons = document.querySelectorAll('a[href="javascript:window.print()"]');
    printButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            window.print();
        });
    });

    // 添加代码片段打字机效果（可选）
    const codeSnippet = document.querySelector('.code-snippet code');
    if (codeSnippet) {
        const originalCode = codeSnippet.textContent;
        codeSnippet.textContent = '';

        let i = 0;
        function typeWriter() {
            if (i < originalCode.length) {
                codeSnippet.textContent += originalCode.charAt(i);
                i++;
                setTimeout(typeWriter, 10);
            }
        }

        // 当代码片段进入视口时开始打字效果
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    typeWriter();
                    observer.unobserve(entry.target);
                }
            });
        });

        observer.observe(codeSnippet);
    }

    // 添加当前年份到页脚
    const currentYear = new Date().getFullYear();
    const yearElement = document.querySelector('.footer p:first-child');
    if (yearElement && yearElement.textContent.includes('2026')) {
        yearElement.textContent = yearElement.textContent.replace('2026', currentYear.toString());
    }

    // 添加加载完成后的淡入效果
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';

    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);

    // 控制台欢迎信息（彩蛋）
    console.log('%c👋 欢迎来到胡贞虎的个人主页！', 'font-size: 16px; color: #3b82f6; font-weight: bold;');
    console.log('%c🎯 求职意向：数据开发工程师', 'color: #10b981;');
    console.log('%c📞 联系方式：15641698810', 'color: #8b5cf6;');
    console.log('%c💼 项目经验：校园点餐系统、药品库存管理系统', 'color: #f59e0b;');
});