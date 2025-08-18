<template>
  <div :class="$style.loginlightpc">
    <div :class="$style.lefe">
      <div :class="$style.circle" />
      <img :class="$style.circleIcon" alt="" src="/images/login-light-circle.svg" />
      <img :class="$style.circleIcon1" alt="" src="/images/login-light-ellipse-1.svg" />
      <img :class="$style.circleIcon2" alt="" src="/images/login-light-ellipse-2.svg" />
      <img :class="$style.gradationIcon" alt="" src="/images/login-light-ellipse-1.svg" />
      <img :class="$style.circleIcon3" alt="" src="/images/login-light-circle.svg" />
      <img :class="$style.character1Icon" alt="" src="/images/login-light-character-1.png" />
      <img :class="$style.circleIcon4" alt="" src="/images/login-light-circle.svg" />
      <div :class="$style.copyrightAll">
        Copyright © All right reserved by Hanwha Systems Co., Ltd.
      </div>
    </div>
    <div :class="$style.logoParent">
      <div :class="$style.logo">
        <b :class="$style.oasis">OASIS</b>
        <img :class="$style.ciIcon" alt="" src="/images/login-light-ci.svg" />
      </div>
      <div :class="$style.frameParent">
        <div :class="$style.koreanParent">
          <div :class="$style.korean">Korean</div>
          <div :class="$style.arrow">
            <div :class="$style.area" />
            <img :class="$style.stroke2Stroke" alt="" src="/images/login-light-arrow.svg" />
          </div>
        </div>
        <div :class="$style.buttonIconWrapper">
          <div :class="$style.buttonIcon">
            <div :class="$style.icon03State">
              <img
                :class="$style.vectorStrokeIcon"
                alt=""
                src="/images/login-light-002-icon-03-state.svg"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
    <div :class="$style.frameGroup">
      <div :class="$style.oasisParent">
        <div :class="$style.oasisContainer">
          <p :class="$style.p">나만의 업무비서</p>
          <p :class="$style.oasis1">
            <span :class="$style.span">
              <span :class="$style.oasis3">OASIS</span>
            </span>
            <span>
              <span :class="$style.span"> </span>
              <span :class="$style.span1"> 를 만나보세요</span>
            </span>
          </p>
        </div>
        <div :class="$style.div">
          <p :class="$style.oasis1">나만의 오아시스에 빠져드는 순간</p>
          <p :class="$style.oasis1">일은 가벼워지고, 하루는 효율적으로 바뀝니다.</p>
        </div>
      </div>
      <div :class="$style.frameContainer">
        <div :class="$style.frameDiv">
          <div :class="$style.frameParent1">
            <div :class="$style.wrapper">
              <div :class="$style.div1">이메일 주소를 입력해주세요.</div>
            </div>
            <div :class="$style.wrapper">
              <div :class="$style.div1">비밀번호를 입력해주세요.</div>
            </div>
          </div>
          <div :class="$style.parent">
            <div :class="$style.div3">비밀번호를 잊으셨나요?</div>
            <img :class="$style.arrow" alt="" src="/images/login-light-002-icon-01-arr.svg" />
          </div>
        </div>
        <div :class="$style.frame">
          <div :class="$style.div4">로그인</div>
        </div>
      </div>
    </div>
  </div>
</template>

<style>
/* 브라우저 기본 스타일 리셋 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  margin: 0;
  padding: 0;
}
</style>

<style module>
.circle {
  position: absolute;
  top: 868px;
  left: 84px;
  filter: blur(120px);
  border-radius: 50%;
  background-color: #cedcf6;
  width: 339px;
  height: 339px;
}
.circleIcon {
  position: absolute;
  top: 311px;
  left: 648px;
  border-radius: 450px;
  width: 270px;
  height: 270px;
  overflow: hidden;
  object-fit: cover;
}
.circleIcon1 {
  position: absolute;
  top: 253.59px;
  left: 490.61px;
  border-radius: 450px;
  width: 1075.5px;
  height: 1082.8px;
  overflow: hidden;
  object-fit: contain;
}
.circleIcon2 {
  position: absolute;
  top: -386.86px;
  left: -31px;
  border-radius: 450px;
  width: 983.5px;
  height: 983.5px;
  overflow: hidden;
  object-fit: contain;
}
.gradationIcon {
  position: absolute;
  top: 299px;
  left: 170px;
  width: 430px;
  height: 492px;
}
.circleIcon3 {
  position: absolute;
  top: 823.57px;
  left: -138.57px;
  border-radius: 450px;
  width: 477.7px;
  height: 477.7px;
  overflow: hidden;
  object-fit: contain;
}
.character1Icon {
  position: absolute;
  top: 299px;
  left: 120px;
  width: 640px;
  height: 529px;
  object-fit: cover;
}
.circleIcon4 {
  position: absolute;
  top: 556px;
  left: -95px;
  border-radius: 450px;
  width: 179px;
  height: 179px;
  overflow: hidden;
  object-fit: cover;
}
.copyrightAll {
  position: absolute;
  bottom: 80px;
  left: 132px;
  line-height: 140%;
  display: flex;
  align-items: center;
  width: 400px;
}
.lefe {
  position: absolute;
  top: 0px;
  left: 0px;
  background: linear-gradient(180deg, #f4f8fb, #e2e8f6);
  width: 900px;
  height: 1080px;
  overflow: hidden;
}
.oasis {
  position: absolute;
  top: 6.24px;
  left: 57.61px;
  line-height: 33.66px;
}
.ciIcon {
  position: absolute;
  height: 100%;
  width: 32.3%;
  top: 0%;
  right: 67.7%;
  bottom: 0%;
  left: 0%;
  max-width: 100%;
  overflow: hidden;
  max-height: 100%;
}
.logo {
  width: 148.6px;
  position: relative;
  height: 46px;
}
.korean {
  width: 66px;
  position: relative;
  letter-spacing: 0.06em;
  line-height: 140%;
  font-weight: 500;
  display: flex;
  align-items: center;
  height: 20px;
  flex-shrink: 0;
}
.area {
  position: absolute;
  height: 100%;
  width: 100%;
  top: 0%;
  right: 0%;
  bottom: 0%;
  left: 0%;
}
.stroke2Stroke {
  position: absolute;
  height: 31.5%;
  width: 56.5%;
  top: 34.16%;
  right: 21.84%;
  bottom: 34.34%;
  left: 21.66%;
  max-width: 100%;
  overflow: hidden;
  max-height: 100%;
}
.arrow {
  width: 20px;
  position: relative;
  height: 20px;
}
.koreanParent {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: flex-start;
  gap: 4px;
}
.vectorStrokeIcon {
  position: absolute;
  height: 81.5%;
  width: 81.5%;
  top: 9.17%;
  right: 9.33%;
  bottom: 9.33%;
  left: 9.17%;
  max-width: 100%;
  overflow: hidden;
  max-height: 100%;
}
.icon03State {
  width: 20px;
  position: relative;
  height: 20px;
  overflow: hidden;
  flex-shrink: 0;
}
.buttonIcon {
  width: 25.6px;
  box-shadow: 0px 1.600000023841858px 3.2px rgba(0, 0, 0, 0.25);
  border-radius: 78.72px;
  background-color: #fff;
  height: 25.6px;
  overflow: hidden;
  flex-shrink: 0;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  padding: 10.2px;
  box-sizing: border-box;
}
.buttonIconWrapper {
  width: 60px;
  border-radius: 40px;
  background-color: #f4f4f5;
  border: 1px solid #d6d6d6;
  box-sizing: border-box;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: flex-end;
  padding: 3.2px;
}
.frameParent {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: flex-start;
  gap: 24px;
  font-size: 18px;
  font-family: Pretendard;
}
.logoParent {
  position: absolute;
  top: 80px;
  left: 132px;
  width: 1656px;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 0px;
  font-size: 32px;
  color: #333;
  font-family: 'DM Sans';
}
.p {
  margin: 0;
  font-weight: 500;
}
.oasis3 {
  background: linear-gradient(90deg, #3b78ff 0%, #b06dab 33.65%, #d96570 61.06%);
  background-clip: text;
  -webkit-text-fill-color: transparent;
}
.span {
  font-size: 50px;
  font-weight: 600;
  font-family: Pretendard;
}
.span1 {
  font-weight: 500;
}
.oasis1 {
  margin: 0;
}
.oasisContainer {
  align-self: stretch;
  position: relative;
  line-height: 120%;
}
.div {
  align-self: stretch;
  position: relative;
  font-size: 18px;
  line-height: 140%;
  color: #37383c;
}
.oasisParent {
  width: 486px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  gap: 20px;
}
.div1 {
  position: absolute;
  top: 20px;
  left: 20.42px;
  line-height: 140%;
  display: inline-block;
  width: 238.9px;
  height: 28.6px;
}
.wrapper {
  align-self: stretch;
  position: relative;
  border-radius: 12px;
  background-color: #fff;
  height: 68px;
  overflow: hidden;
  flex-shrink: 0;
}
.frameParent1 {
  align-self: stretch;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  gap: 14px;
}
.div3 {
  position: relative;
  line-height: 140%;
}
.parent {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: flex-start;
  gap: 4px;
  font-size: 16px;
  color: #47484c;
}
.frameDiv {
  align-self: stretch;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: flex-start;
  gap: 20px;
}
.div4 {
  position: relative;
  line-height: 140%;
  font-weight: 600;
}
.frame {
  align-self: stretch;
  box-shadow: 0px 10px 24px 4px rgba(68, 97, 242, 0.2);
  border-radius: 12px;
  background-color: #376af6;
  height: 68px;
  overflow: hidden;
  flex-shrink: 0;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  padding: 18px 176px;
  box-sizing: border-box;
  color: #fff;
}
.frameContainer {
  align-self: stretch;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  gap: 36px;
  font-size: 20px;
  color: #858588;
}
.frameGroup {
  position: absolute;
  top: calc(50% - 260px);
  left: 1140px;
  width: 540px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  gap: 64px;
  font-size: 48px;
  color: #171719;
}
.loginlightpc {
  width: 100%;
  position: relative;
  background-color: #f2f5fa;
  height: 1080px;
  text-align: left;
  font-size: 15px;
  color: #797c87;
  font-family: Pretendard;
}
</style>
