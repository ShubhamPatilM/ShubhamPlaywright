// @ts-check
import { chromium, defineConfig, devices, expect } from '@playwright/test';


const  config = ({
  testDir: './tests',
  
  timeout : 40*1000,

  expect:{
    timeout :45*10000,
  },
  
  reporter : 'html',

  projects : 
  [
    {
       name :'edge',
       use:
        { 
           browserName : 'edge',
           headless : true,
           screenshot :'on',
           trace : 'on',
           ...devices['ihone11'],
        }
    },
     {
       name : 'chrome',
       use:
        { 
           browserName : 'chromium',
           headless : true,
           screenshot :'on',
           trace : 'on',
           ...devices['ihone11'],
        
        }
    }
  ]
})
  module.exports= config;
