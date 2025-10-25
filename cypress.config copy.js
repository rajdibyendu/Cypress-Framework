const { defineConfig } = require('cypress');
const sql = require('mssql');
const path = require('path');
const xlsx = require('xlsx');

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      // Register cypress-mochawesome-reporter plugin
      require('cypress-mochawesome-reporter/plugin')(on);

      // Your custom tasks
      on('task', {
        readXlsx({ filePath, sheetName }) {
          try {
            const absolutePath = path.join(__dirname, 'cypress', 'fixtures', filePath);
            const workbook = xlsx.readFile(absolutePath);
            const worksheet = workbook.Sheets[sheetName];
            if (!worksheet) {
              throw new Error(sheetName + ' not found in ' + filePath);
            }
            return xlsx.utils.sheet_to_json(worksheet);
          } catch (error) {
            throw error;
          }
        },
        async deleteRecords({ sponsorName, emailid }) {
          try {
            const pool = await sql.connect({
              user: 'FNS_QAUser',
              password: 'LYWzqpqox9Z8y72',
              server: 'SPN-XAPP01',
              database: 'FNS_QA',
              options: {
                encrypt: true, // Set to false if using local SQL Server 
                trustServerCertificate: true
              }
            });
            const request = pool.request();
            request.input('sponsorName', sql.VarChar, sponsorName);
            request.input('emailid', sql.VarChar, emailid);

            // SQL Query to delete records 
            const query = `EXEC sys.sp_set_session_context @key = N'X_TENANT_ID', @value = '-1'; 
            
            DELETE FROM Onboarding.SGT_REGISTRATION WHERE REFFERENCE_ID IN(SELECT SPONSOR_ID FROM SPONSOR.SGT_SPONSOR WHERE SPONSOR_NAME = @sponsorName); 
            DELETE FROM Neotrient_Config.SGT_CLIENT_USER_MAP WHERE USER_SERIAL_ID IN(SELECT USER_SERIAL_ID FROM dbo.SGS_USER WHERE ORGANIZATION_ID IN(SELECT SPONSOR_ID FROM SPONSOR.SGT_SPONSOR WHERE SPONSOR_NAME = @sponsorName)); 
            DELETE FROM dbo.SGS_USER_ROLES WHERE USER_SERIAL_ID IN(SELECT USER_SERIAL_ID FROM dbo.SGS_USER WHERE ORGANIZATION_ID IN(SELECT SPONSOR_ID FROM SPONSOR.SGT_SPONSOR WHERE SPONSOR_NAME = @sponsorName)); 
            DELETE FROM Contact.SGT_CONTACT WHERE CONTACT_ID IN(SELECT PERSON_ID FROM dbo.SGS_USER WHERE ORGANIZATION_ID IN(SELECT SPONSOR_ID FROM SPONSOR.SGT_SPONSOR WHERE SPONSOR_NAME = @sponsorName)); 
            DELETE FROM dbo.SGS_USER WHERE ORGANIZATION_ID IN(SELECT SPONSOR_ID FROM SPONSOR.SGT_SPONSOR WHERE SPONSOR_NAME = @sponsorName); DELETE FROM Contact.SGT_SPONSOR_CONTACT_REL WHERE SPONSOR_ID IN(SELECT SPONSOR_ID FROM SPONSOR.SGT_SPONSOR WHERE SPONSOR_NAME = @sponsorName); 
            DELETE FROM SPONSOR.SGT_SPONSOR_PROGRAMS WHERE SPONSOR_ID IN(SELECT SPONSOR_ID FROM SPONSOR.SGT_SPONSOR WHERE SPONSOR_NAME = @sponsorName); 
            DELETE from Contact.SGT_ADDRESS where ADDRESS_ID IN(select distinct MAPPED_RECORD_ID from SPONSOR.SGT_SPONSOR left join Contact.SGT_ADDR_COMM_MAPPING on SOURCE_RECORD_ID = SPONSOR_ID and MAPPED_TYPE_VALUE = 'ADDR' where SPONSOR_NAME = @sponsorName); 
            DELETE from Contact.SGT_COMMUNICATION where COMM_ID = (select MAPPED_RECORD_ID from SPONSOR.SGT_SPONSOR left join Contact.SGT_ADDR_COMM_MAPPING on SOURCE_RECORD_ID = SPONSOR_ID and MAPPED_TYPE_VALUE = 'COMM' where SPONSOR_NAME = @sponsorName); 
            DELETE FROM Contact.SGT_ADDR_COMM_MAPPING WHERE SOURCE_RECORD_ID IN(SELECT SPONSOR_ID FROM SPONSOR.SGT_SPONSOR WHERE SPONSOR_NAME = @sponsorName); 
            DELETE from Contact.SGT_COMMUNICATION where EMAIL = @emailid; 
            DELETE FROM SPONSOR.SGT_SPONSOR WHERE SPONSOR_NAME = @sponsorName; 
            DELETE from Onboarding.SGT_REGISTRATION where REFFERENCE_MAIL = @emailid;`

            await request.query(query);
            await pool.close(); 
            return null;
          } catch (error) {
            throw new Error('Database operation failed: ' + error.message);
          }
        }
      });
      return config;
    }
  },

  reporter: 'cypress-mochawesome-reporter',
  reporterOptions: {
    charts: true,
    reportPageTitle: 'FNS Cypress Automation',
    reportFilename: 'test-report',
    html: true,
    json: false,
    embeddedScreenshots: true,
    inlineAssets: true,
    saveAllAttempts: false
  },

  video: false
});
