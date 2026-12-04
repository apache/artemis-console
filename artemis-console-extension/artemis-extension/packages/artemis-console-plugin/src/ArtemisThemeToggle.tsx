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
  import { Button, Tooltip } from '@patternfly/react-core'
  import { MoonIcon } from '@patternfly/react-icons/dist/esm/icons/moon-icon'
  import { SunIcon } from '@patternfly/react-icons/dist/esm/icons/sun-icon'
  import React, { useState } from 'react'
  import { artemisThemeService } from './artemis-theme-service'

  /**
   * Masthead button that switches the console between light and dark mode.
   */
  export const ArtemisThemeToggle: React.FunctionComponent = () => {
    const [theme, setTheme] = useState(artemisThemeService.currentTheme())

    const toggleTheme = () => {
      const newTheme = theme === 'dark' ? 'light' : 'dark'
      artemisThemeService.setTheme(newTheme)
      setTheme(newTheme)
    }

    const label = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'

    return (
      <Tooltip content={label}>
        <Button data-testid='artemis-theme-toggle' variant='plain' aria-label={label} onClick={toggleTheme}>
          {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
        </Button>
      </Tooltip>
    )
  }
