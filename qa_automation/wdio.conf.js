exports.config = {
    // ====================
    // Runner Configuration
    // ====================
    runner: 'local',
    port: 4723,
    
    // ==================
    // Specify Test Files
    // ==================
    specs: [
        './test/specs/**/*.js'
    ],
    exclude: [],
    
    // ============
    // Capabilities
    // ============
    maxInstances: 1,
    capabilities: [{
        platformName: 'Android',
        'appium:deviceName': 'Android Emulator', // Ubah ke nama device/emulator Anda
        'appium:automationName': 'UiAutomator2',
        // 'appium:app': 'path/to/your/app.apk', // <- Uncomment dan isi path ke file APK jika perlu di-install tiap run
        'appium:appPackage': 'com.example.flutter_application_1',
        'appium:appActivity': '.MainActivity',
    }],
    
    // ===================
    // Test Configurations
    // ===================
    logLevel: 'info',
    bail: 0,
    baseUrl: 'http://localhost',
    waitforTimeout: 10000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,
    services: ['appium'], // Menjalankan server Appium secara otomatis
    framework: 'mocha',
    reporters: ['spec'],
    mochaOpts: {
        ui: 'bdd',
        timeout: 60000
    },
}
