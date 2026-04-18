// @ts-check
import { chromium, defineConfig, devices, expect } from '@playwright/test';


const  config = ({
  testDir: './tests',
  
  timeout : 40*1000,
  //retries : 1,
//  workers:2,
  //fullyParallel: true,
  

  expect:{
    timeout :45*10000,
  },
  
  reporter : 'html',
  //reporter: "allure-playwright",

  use :
  {
    browserName : 'chromium',
    headless : false,
    screenshot :'on',
    trace : 'on', 
    //video : 'on',
    
  },

});

module.exports= config;
