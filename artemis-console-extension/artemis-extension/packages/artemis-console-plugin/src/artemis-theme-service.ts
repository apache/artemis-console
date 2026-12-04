/*
   * Licensed to the Apache Software Foundation (ASF) under one or more
   * contributor license agreements.  See the NOTICE file distributed with
   * this work for additional information regarding copyright ownership.
   * The ASF licenses this file to You under the Apache License, Version 2.0
   * (the "License"); you may not use this file except in compliance with
   * the License.  You may obtain a copy of the License at
   *
   *      http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
  import { hawtio } from '@hawtio/react'

  /**
   * PatternFly v5 dark theme class.
   * See https://www.patternfly.org/developer-resources/dark-theme-handbook
   */
  export const PATTERNFLY_THEME_CLASS = 'pf-v5-theme-dark'

  /**
   * Key under which Hawtio persists an explicitly selected UI theme. The same key is used here so the
   * preference keeps working once the console is upgraded to a Hawtio version that handles it itself.
   */
  export const STORAGE_KEY_THEME = 'hawtio.theme'

  /** Key with which Hawtio stops following the browser's `prefers-color-scheme` setting. */
  export const STORAGE_KEY_DISABLE_THEME_LISTENER = 'hawtio.disableThemeListener'

  export type ArtemisTheme = 'light' | 'dark'

  /**
   * Handles the light / dark theme of the console. Until the user picks a theme the browser setting is
   * followed, which is what Hawtio does on its own. Once a theme is chosen it is persisted and wins over
   * the browser setting.
   */
  class ArtemisThemeService {
    /** The theme explicitly chosen by the user, or `undefined` when the browser setting is followed. */
    savedTheme(): ArtemisTheme | undefined {
      const saved = localStorage.getItem(STORAGE_KEY_THEME)
      return saved === 'dark' || saved === 'light' ? saved : undefined
    }

    /** The theme currently applied to the document. */
    currentTheme(): ArtemisTheme {
      return document.documentElement.classList.contains(PATTERNFLY_THEME_CLASS) ? 'dark' : 'light'
    }

    /** Applies a theme to the document without persisting it. */
    applyTheme(theme: ArtemisTheme) {
      if (theme === 'dark') {
        document.documentElement.classList.add(PATTERNFLY_THEME_CLASS)
      } else {
        document.documentElement.classList.remove(PATTERNFLY_THEME_CLASS)
      }
    }

    /**
     * Applies and persists the theme chosen by the user. From this point on a change of the browser
     * setting no longer overrides the choice.
     */
    setTheme(theme: ArtemisTheme) {
      localStorage.setItem(STORAGE_KEY_THEME, theme)
      localStorage.setItem(STORAGE_KEY_DISABLE_THEME_LISTENER, 'true')
      hawtio.removeWindowThemeListener()
      this.applyTheme(theme)
    }

    /**
     * Restores a theme chosen in an earlier session. Called while the plugin is registered, before Hawtio
     * installs its own browser theme listener, so the page is rendered with the right theme immediately.
     */
    restoreSavedTheme() {
      const saved = this.savedTheme()
      if (saved) {
        localStorage.setItem(STORAGE_KEY_DISABLE_THEME_LISTENER, 'true')
        this.applyTheme(saved)
      }
    }
  }
  
  export const artemisThemeService = new ArtemisThemeService()