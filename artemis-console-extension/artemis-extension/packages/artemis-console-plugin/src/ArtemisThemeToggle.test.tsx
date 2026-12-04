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
  import { fireEvent, render, screen } from '@testing-library/react'
  import { ArtemisThemeToggle } from './ArtemisThemeToggle'
  import { PATTERNFLY_THEME_CLASS, STORAGE_KEY_THEME } from './artemis-theme-service'

  jest.mock('@hawtio/react', () => ({
    ...jest.requireActual('@hawtio/react'),
    hawtio: {
      removeWindowThemeListener: jest.fn()
    }
  }))

  describe('ArtemisThemeToggle', () => {
    beforeEach(() => {
      localStorage.clear()
      document.documentElement.classList.remove(PATTERNFLY_THEME_CLASS)
    })

    it('switches the console to dark mode and remembers the choice', () => {
      render(<ArtemisThemeToggle />)

      fireEvent.click(screen.getByTestId('artemis-theme-toggle'))

      expect(document.documentElement.classList.contains(PATTERNFLY_THEME_CLASS)).toBe(true)
      expect(localStorage.getItem(STORAGE_KEY_THEME)).toBe('dark')
    })

    it('switches the console back to light mode and remembers the choice', () => {
      document.documentElement.classList.add(PATTERNFLY_THEME_CLASS)
      render(<ArtemisThemeToggle />)

      fireEvent.click(screen.getByTestId('artemis-theme-toggle'))

      expect(document.documentElement.classList.contains(PATTERNFLY_THEME_CLASS)).toBe(false)
      expect(localStorage.getItem(STORAGE_KEY_THEME)).toBe('light')
    })
  })