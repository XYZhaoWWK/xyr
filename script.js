// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 添加滚动动画效果
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // 为各个部分添加动画效果
    const animatedElements = document.querySelectorAll('.hero-text, .about-item, .gallery-item');
    
    animatedElements.forEach(el => {
        el.style.opacity = 0;
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
    });

    // 添加点击高亮效果
    const highlights = document.querySelectorAll('.highlight');
    
    highlights.forEach(highlight => {
        highlight.addEventListener('click', function() {
            this.style.backgroundColor = '#ffcc00';
            setTimeout(() => {
                this.style.backgroundColor = '#ffeb3b';
            }, 300);
        });
    });

    // 控制台欢迎信息
    console.log("欢迎来到许悠然的自信小窝！圆圆女孩也可以闪闪发光哦~");
});