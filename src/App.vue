<template>
  <div class="oasis-login">
    <!-- 좌측 패널 -->
    <div class="left-panel" :class="{ 'dark-theme': isDark }">
      <!-- 로고 -->
      <div class="logo-section">
        <div class="logo">
          <div class="ci-icon"></div>
          <span class="oasis-text">OASIS</span>
        </div>
      </div>

      <!-- 캐릭터 이미지 -->
      <div class="character-section">
        <div class="character-placeholder"></div>
      </div>

      <!-- 저작권 -->
      <div class="copyright">Copyright © All right reserved by Hanwha Systems Co., Ltd.</div>
    </div>

    <!-- 우측 패널 -->
    <div class="right-panel" :class="{ 'dark-theme': isDark }">
      <!-- 상단 헤더 -->
      <div class="header">
        <!-- 태블릿 모드에서만 보이는 로고 -->
        <div class="mobile-logo">
          <div class="logo">
            <div class="ci-icon"></div>
            <span class="oasis-text">OASIS</span>
          </div>
        </div>

        <div class="header-right">
          <div class="language-selector">
            <span>Korean</span>
            <div class="arrow-down">
              <svg width="20" height="20" viewBox="0 0 20 20">
                <path d="M5 8l5 5 5-5" stroke="currentColor" stroke-width="2" fill="none" />
              </svg>
            </div>
          </div>
          <div class="theme-toggle" :class="{ dark: isDark }" @click="toggleTheme">
            <div class="toggle-button" :class="{ 'dark-mode': isDark }">
              <img
                v-if="!isDark"
                class="toggle-icon"
                src="@/assets/sun.svg"
                alt="Light mode"
                width="20"
                height="20"
              />
              <img
                v-else
                class="toggle-icon"
                src="@/assets/moon.svg"
                alt="Dark mode"
                width="20"
                height="20"
              />
            </div>
          </div>
        </div>
      </div>

      <!-- 메인 컨텐츠 -->
      <div class="main-content">
        <div class="content-wrapper">
          <!-- 타이틀 섹션 -->
          <div class="title-section">
            <div class="main-title">
              <p class="subtitle">나만의 업무비서</p>
              <h1 class="title"><span class="oasis-gradient">OASIS</span> 를 만나보세요</h1>
            </div>
            <div class="description">
              <p>나만의 오아시스에 빠져드는 순간</p>
              <p>일은 가벼워지고, 하루는 효율적으로 바뀝니다.</p>
            </div>
          </div>

          <!-- 로그인 폼 -->
          <div class="login-form">
            <div class="form-fields">
              <!-- 아이디 입력 -->
              <div class="input-field">
                <svg class="input-icon" width="24" height="24" viewBox="0 0 24 24">
                  <path
                    d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"
                    fill="currentColor"
                  />
                </svg>
                <input type="text" placeholder="아이디를 입력해주세요." />
              </div>

              <!-- 비밀번호 입력 -->
              <div class="input-field">
                <svg class="input-icon" width="24" height="24" viewBox="0 0 24 24">
                  <path
                    d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"
                    fill="currentColor"
                  />
                </svg>
                <input type="password" placeholder="비밀번호를 입력해주세요." />
              </div>
            </div>

            <!-- 비밀번호 찾기 -->
            <div class="forgot-password">
              <span>비밀번호를 잊으셨나요?</span>
              <svg width="20" height="20" viewBox="0 0 20 20">
                <path d="M7 10l5-5 5 5" stroke="currentColor" stroke-width="2" fill="none" />
              </svg>
            </div>

            <!-- 로그인 버튼 -->
            <button class="login-button">로그인</button>
          </div>
        </div>
      </div>

      <!-- 모바일에서만 보이는 저작권 -->
      <div class="mobile-copyright">
        Copyright © All right reserved by Hanwha Systems Co., Ltd.
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useTheme } from 'vuetify'

// Vuetify 테마 시스템 사용
const theme = useTheme()

// 현재 테마가 다크 모드인지 확인
const isDark = computed(() => theme.global.name.value === 'dark')

// 테마 토글 함수
const toggleTheme = () => {
  // Vuetify 테마 전환
  theme.global.name.value = theme.global.name.value === 'light' ? 'dark' : 'light'
}
</script>

<style lang="scss" scoped>
// 브레이크포인트 변수 정의
$tablet-breakpoint: 768px;
$pc-breakpoint: 1024px;

// 폰트 import (실제 프로젝트에서는 main.js나 별도 파일에서 관리)
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@700&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Pretendard:wght@400;500;600&display=swap');

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.oasis-login {
  width: 100vw;
  height: 100vh;
  display: flex;
  min-width: 1023px;
  max-width: 1920px;
  margin: 0 auto;
  background-color: #f2f5fa;

  // 태블릿 이하에서는 우측 패널만 표시
  @media (max-width: #{$pc-breakpoint - 1px}) {
    .left-panel {
      display: none;
    }
  }
}

// 좌측 패널
.left-panel {
  flex: 1;
  min-width: 768px;
  max-width: 900px;
  height: 100vh;
  position: relative;
  background-image: url('@/assets/images/light-login-bg.png');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  overflow: hidden;

  &.dark-theme {
    background-image: url('@/assets/images/dark-login-bg.png');
  }

  // 이미지 파일이 없을 경우 fallback 배경
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(180deg, #f4f8fb, #e2e8f6);
    z-index: -1;
  }
}

.logo-section {
  position: absolute;
  top: 80px;
  left: 132px;
  z-index: 10;

  .logo {
    display: flex;
    align-items: center;
    width: 148.6px;
    height: 46px;

    .ci-icon {
      width: 48px;
      height: 46px;

      background-image: url('@/assets/ci.svg');
      border-radius: 8px;
      margin-right: 8px;
    }

    .oasis-text {
      font-family: 'DM Sans', sans-serif;
      font-size: 32px;
      font-weight: 700;
      line-height: 33.66px;
      color: #171719;
    }
  }
}

// 다크 테마에서 로고 텍스트 색상 변경
.left-panel.dark-theme .logo-section .logo .oasis-text {
  color: #ffffff;
}

.character-section {
  position: absolute;
  width: 72.22%;
  top: calc(50% - 232px);
  right: 16.67%;
  left: 11.11%;
  height: 529px;
  z-index: 5;

  .character-placeholder {
    width: 100%;
    height: 100%;
    background-image: url('@/assets/images/character.png'); // 실제 이미지 경로로 변경 필요
    background-size: contain;
    background-position: center;
    background-repeat: no-repeat;
  }
}

.copyright {
  position: absolute;
  bottom: 80px;
  left: 132px;
  font-size: 15px;
  line-height: 140%;
  font-family: 'Pretendard', sans-serif;
  color: #858588;
  width: 400px;
  z-index: 10;
}

// 다크 테마에서 저작권 텍스트 색상 변경
.left-panel.dark-theme .copyright {
  color: #a0a0a0;
}

// 우측 패널
.right-panel {
  flex: 1;
  min-width: 768px;
  height: 100vh;
  background-color: #f2f5fa;
  display: flex;
  flex-direction: column;
  font-family: 'Pretendard', sans-serif;
  overflow: hidden;

  &.dark-theme {
    background-color: #09031c;
  }

  // 태블릿 이하에서 배경 이미지 적용
  @media (max-width: #{$pc-breakpoint - 1px}) {
    background-image: url('@/assets/images/light-login-bg.png');
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    position: relative;

    &.dark-theme {
      background-image: url('@/assets/images/dark-login-bg.png');
    }

    // 이미지 파일이 없을 경우 fallback 배경
    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(180deg, #f4f8fb, #e2e8f6);
      z-index: -1;
    }
  }

  // 모바일에서도 배경 이미지 적용
  @media (max-width: #{$tablet-breakpoint - 1px}) {
    background-image: url('@/assets/images/light-login-bg.png');
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    min-width: 390px;

    &.dark-theme {
      background-image: url('@/assets/images/dark-login-bg.png');
    }
  }
}

.mobile-copyright {
  display: none;
  position: absolute;
  bottom: 20px;
  left: 20px;
  right: 20px;
  text-align: center;
  font-size: 12px;
  line-height: 140%;
  font-family: 'Pretendard', sans-serif;
  color: #858588;
  z-index: 10;

  // 모바일에서만 표시
  @media (max-width: #{$tablet-breakpoint - 1px}) {
    display: block;
  }
}

// 다크 테마에서 모바일 저작권 텍스트 색상 변경
.right-panel.dark-theme .mobile-copyright {
  color: #a0a0a0;
}

.header {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding: 87px 132px 0 0;
  gap: 24px;

  // 태블릿 이하에서 헤더 레이아웃 변경
  @media (max-width: #{$pc-breakpoint - 1px}) {
    justify-content: space-between;
    padding: 40px 20px 0 20px;
  }

  .mobile-logo {
    display: none;

    // 태블릿 이하에서만 로고 표시
    @media (max-width: #{$pc-breakpoint - 1px}) {
      display: block;
    }

    .logo {
      display: flex;
      align-items: center;

      .ci-icon {
        width: 32px;
        height: 30px;
        background-image: url('@/assets/ci.svg');
        background-size: contain;
        background-repeat: no-repeat;
        border-radius: 6px;
        margin-right: 6px;
      }

      .oasis-text {
        font-family: 'DM Sans', sans-serif;
        font-size: 24px;
        font-weight: 700;
        line-height: 25px;
        color: #171719;
      }
    }
  }

  // 다크 테마에서 모바일 로고 텍스트 색상 변경 (올바른 선택자)
  .header-right {
    display: flex;
    align-items: center;
    gap: 24px;
  }

  .language-selector {
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 18px;
    color: #47484c;
    font-weight: 500;
    letter-spacing: 0.06em;
    line-height: 140%;
    cursor: pointer;

    .arrow-down {
      width: 20px;
      height: 20px;
      color: #47484c;
    }
  }

  // 다크 테마에서 언어 선택기 색상 변경
  &.dark-theme .language-selector {
    color: #efefef;

    .arrow-down {
      color: #ffffff;
    }
  }

  .theme-toggle {
    width: 60px;
    height: 32px;
    background-color: #ffffff;
    border: 0.5px solid #e1e5e9;
    background: #efefef;
    border-radius: 16px;
    padding: 2px;
    display: flex;
    align-items: center;
    cursor: pointer;
    transition: all 0.3s ease;

    &:hover {
      border-color: #d1d5db;
    }

    &.dark {
      // background-color: #374151;
      // border-color: #4b5563;
      background: #2b263c;
      border: none;
    }

    .toggle-button {
      width: 28px;
      height: 28px;
      padding: 3.2px;
      gap: 19.2px;
      background-color: #ffffff;
      border-radius: 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      transform: translateX(28px);
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);

      &.dark-mode {
        transform: translateX(0);
      }

      .toggle-icon {
        width: 20px;
        height: 20px;
        transition: all 0.3s ease;

        // 이미지 색상은 SVG 파일 자체에서 결정됨
        filter: none;
      }
    }
  }
}

// 태블릿/모바일에서 다크 테마 텍스트 색상 변경
.right-panel.dark-theme .header {
  .mobile-logo .logo .oasis-text {
    color: #ffffff;
  }

  .language-selector {
    color: #ffffff;

    .arrow-down {
      color: #ffffff;
    }
  }
}

.main-content {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0 240px 87px;

  @media (max-width: 1200px) {
    padding: 0 120px 87px;
  }

  @media (max-width: #{$pc-breakpoint - 1px}) {
    padding: 0 60px 40px;
  }
}

.content-wrapper {
  width: 540px;
  max-width: 100%;
}

.title-section {
  white-space: nowrap;
  margin-bottom: 64px;

  .main-title {
    margin-bottom: 20px;

    .subtitle {
      font-size: 48px;
      line-height: 120%;
      font-weight: 500;
      color: #171719;
      margin-bottom: 0;
    }

    .title {
      font-size: 48px;
      line-height: 120%;
      font-weight: 500;
      color: #171719;
      margin: 0;

      .oasis-gradient {
        font-size: 50px;
        font-weight: 600;
        background: linear-gradient(90deg, #3b78ff, #b06dab 33.65%, #d96570 61.06%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }
    }
  }

  .description {
    font-size: 18px;
    line-height: 140%;
    color: #47484c;

    p {
      margin: 0;
    }
  }
}

// 다크 테마에서 타이틀과 설명 색상 변경
.right-panel.dark-theme .title-section {
  .main-title {
    .subtitle,
    .title {
      color: #ffffff;
    }
  }

  .description {
    color: #b0b0b0;
  }
}

.login-form {
  .form-fields {
    display: flex;
    flex-direction: column;
    gap: 14px;
    margin-bottom: 20px;

    .input-field {
      width: 100%;
      height: 68px;
      background-color: #fff;
      border-radius: 12px;
      display: flex;
      align-items: center;
      padding: 19px 20px;
      gap: 12px;

      .input-icon {
        width: 24px;
        height: 24px;
        color: #a7acb6;
        flex-shrink: 0;
      }

      input {
        flex: 1;
        border: none;
        outline: none;
        font-size: 20px;
        font-family: 'Pretendard', sans-serif;
        color: #171719;
        line-height: 140%;

        &::placeholder {
          color: #a7acb6;
        }
      }
    }
  }

  .forgot-password {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 4px;
    margin-bottom: 36px;
    font-size: 16px;
    color: #47484c;
    cursor: pointer;

    .dark-theme {
      color: #efefef;
    }

    svg {
      width: 20px;
      height: 20px;
      color: #47484c;
      transform: rotate(90deg);
    }

    &:hover {
      text-decoration: underline;
    }
  }

  .login-button {
    width: 100%;
    height: 68px;
    background-color: #376af6;
    border: none;
    border-radius: 12px;
    color: #fff;
    font-size: 20px;
    font-weight: 600;
    line-height: 140%;
    font-family: 'Pretendard', sans-serif;
    cursor: pointer;
    box-shadow: 0px 10px 24px 4px rgba(68, 97, 242, 0.2);
    transition: all 0.3s ease;

    &:hover {
      background-color: #2c5ce6;
      transform: translateY(-1px);
      box-shadow: 0px 12px 28px 6px rgba(68, 97, 242, 0.25);
    }

    &:active {
      transform: translateY(0);
    }
  }
}

// 다크 테마 스타일
.left-panel.dark-theme {
  color: #ffffff;

  .title-section {
    .subtitle,
    .title,
    .description {
      color: #ffffff;
    }

    .oasis-gradient {
      color: #ffffff;
    }
  }

  .login-form {
    .form-fields .input-field {
      background-color: rgba(255, 255, 255, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.2);

      input {
        color: #ffffff;
        background-color: transparent;

        &::placeholder {
          color: rgba(255, 255, 255, 0.7);
        }
      }
    }

    .forgot-password {
      color: rgba(255, 255, 255, 0.8);
    }
  }
}

.right-panel.dark-theme .header {
  .mobile-logo {
    .oasis-text {
      color: #ffffff;
    }
  }

  .language-selector {
    color: #ffffff;
  }
}

// 반응형 처리
@media (max-width: #{$pc-breakpoint - 1px}) {
  .oasis-login {
    min-width: auto;
  }

  .title-section {
    .main-title {
      .subtitle,
      .title {
        font-size: 36px;
      }

      .title .oasis-gradient {
        font-size: 38px;
      }
    }

    .description {
      font-size: 16px;
    }
  }

  .login-form {
    .form-fields .input-field input {
      font-size: 18px;
    }

    .login-button {
      font-size: 18px;
    }
  }
}

@media (max-width: #{$tablet-breakpoint - 1px}) {
  .oasis-login {
    min-width: 320px;
  }

  .main-content {
    padding: 20px;
  }

  .content-wrapper {
    width: 100%;
    max-width: 334px;
    margin: 0 auto;
  }

  .header {
    padding: 20px 20px 0 20px;
  }

  .title-section {
    .main-title {
      .subtitle,
      .title {
        font-size: 28px;
      }

      .title .oasis-gradient {
        font-size: 30px;
      }
    }

    .description {
      font-size: 14px;
    }
  }

  .login-form {
    .form-fields .input-field {
      height: 60px;

      input {
        font-size: 16px;
      }
    }

    .login-button {
      height: 60px;
      font-size: 16px;
    }

    .forgot-password {
      font-size: 14px;
    }
  }
}
</style>
