function clickButton() {
    const areaContainers = document.querySelectorAll('#aside-chatting > div[class^="_area_"] > div[class^="_container_"]');
    if (areaContainers.length < 2) {
        return;
    }
    
    const btn = [...areaContainers[0].querySelectorAll(':scope > button')]
        .find(button => {
        const classes = [...button.classList];

        return !classes.some(c =>
            c.startsWith('_setting_button_') ||
            c.startsWith('_container_vgt54_')
        );
    });

    if (!btn || btn.disabled) {
        return;
    }

    btn.click();
    remain_time = 3600; // 클릭 후 남은 시간 초기화
    console.log('통나무 파워 클릭');
}

function updateTimer() {
    if (remain_time <= 0) {
        clickButton();
        remain_time = 3600; // 초기화
        return;
    }
    
    const toolsDiv = document.querySelector('#aside-chatting > div[class^="_area_"] > div[class^="_tools_"]');
    if (!toolsDiv) {
        remain_time = 3600;
        console.error('tools를 찾지 못했습니다.');
        return;
    }
    
    remainSpan = toolsDiv.querySelector(".point_remain_time");

    if (!remainSpan) {
        remainSpan = document.createElement("span");
        remainSpan.className = "point_remain_time";
        remainSpan.style.paddingLeft = "10px";

        toolsDiv.querySelector('div[class^="_donation_"]').after(remainSpan);
    }
    
    remain_time--;
    
    const minutes = Math.floor(remain_time / 60);
    const seconds = remain_time % 60;
    remainSpan.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

let remain_time = 3600; // 60분

setInterval(clickButton, 5000);
setInterval(updateTimer, 1000);

console.log('통나무 포인트 자동 클릭 스크립트가 실행되었습니다.');
