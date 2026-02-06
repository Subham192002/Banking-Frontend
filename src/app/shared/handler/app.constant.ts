import { IAppConfiguration } from '../interface/IAppConfiguration';

/*
  Generated class for the ApiServicesHandlerService handler.
*/
export abstract class ApiServicesHandlerService {
    /**
 Value of the app name
 */
    //static readonly _app_name: string = "HiroshimaQRApp";
    static readonly _app_name: string = "IPSHWebApp";
    static readonly _encrypt_decrypt_key_local_storage: string = "ipsh-9cb934cf-4df7-4f36-9604-47695d048810";

    /**
 Value of all API services
 */
    static readonly _api_services = {

        // Auth Service
        login: { api: "8811/psh-identity-service/oauth/token" },
        refreshToken: { api: "8811/psh-identity-service/oauth/token/refresh" },
        menuList: { api: "8811/psh-identity-service/user/accessScreenList" },  // Sidebar Menu
        logout: { api: "8811/psh-identity-service/user/oauth/token" },
        getThemeConfig: { api: "8811/psh-identity-service/user/theme" },
        saveThemeConfig: { api: "8811/psh-identity-service/user/theme" },
        updateThemeConfig: { api: "8811/psh-identity-service/user/theme" },
        getLoggedInUser: { api: "8811/psh-identity-service/user/userInfo" },
        tableconfig: { api: "8811/psh-identity-service/user/tableConfig" },

        //User Service
        createUser: { api: "8812/security-service/security/securityUser" },
        updateUser: { api: "8812/security-service/security/securityUser" },
        deleteUserUser: { api: "8812/security-service/security/securityUser/" },
        getUsers: { api: "8812/security-service/security/securityUser" },
        getUser: { api: "8812/security-service/security/securityUser/" },
        getAuditLogDetail: { api: "8811/psh-identity-service/user/audit/get" },
        getSecUserTable: { api: "8812/security-service/security/securityUser/search" },
        verifyUser: { api: "8812/security-service/security/securityUser/verify" },
        getGroupIdList: { api: "8812/security-service/security/securityUser/groupDropDown" },
        getBankIdDrop: { api: "8812/security-service/security/securityUser/getBankIdDropDown" },
        getDepartmentDropdown: { api: "8812/security-service/security/securityUser/departmentDropDown" },
        getHomeScreenUrlDropDown: { api: "8812/security-service/securityGroup/getHomeScreenUrlDropDown" },
        // Mapping Service
        soapServicesForMapTool: { api: "mapper-service/mapper/sourceById?serviceId=" },
        restServiceTreeForMapTool: { api: "adapter-service/restService/details/parseJsonSchema?serviceId=" },
        swiftServicesForMapTool: { api: "adapter-service/swift/getTreeData" },
        wsdlServicesForMapTool: { api: "mapper-service/mapper/destination" },
        wsdlIndividualServicesForMapTool: { api: "adapter-service/webService/details/parseWSDL?serviceId=" },
        saveMapToolMappings: { api: "mapper-service/mapper/mappings" },
        getMapperLibrary: { api: "mapper-service/mapper/library" },
        getMapperLibraryTree: { api: "mapper-service/mapper/libTree" },
        getSavedMapToolMappings: { api: "mapper-service/mapper/mappings?mapperId=" },
        getNetworkListByAdapterType: { api: "adapter-service/nwdftn/details/getNetworkListByAdapterType/" },

        //IncomingEnquiry
        getIncomingEnquiryList: { api: "rtp-service/rtpitr/Lists" },
        getIncomingEnquiryInfo: { api: "rtp-service/rtpitr/getIncomingEnquiryInfo/" },
        getIncomingEnquiryEventDetails: { api: "rtp-service/rtpitr/getEventDetail/" },
        downloadIncomingEvents: { api: "rtp-service/rtpitr/downloadEventAndPsr" },

        //OutgoingEnquiry
        getOutgoingEnquiryList: { api: "rtp-service/rtp/Lists" },
        getAdditionalOutgoingEnquiry: { api: "rtp-service/rtp/getOutEnqInfo/" },
        getOutgoingEvent: { api: "rtp-service/rtp/getEventDetail/" },
        downloadOutgoingEventMsg: { api: "rtp-service/rtp/downloadEventAndPsr" },

        //country service
        getCountryHeaders: { api: "country-service/country/header" },
        getCountryHeader: { api: "country-service/country/header/" },
        deleteCountryHeader: { api: "country-service/country/header/" },
        createCountryHeader: { api: "country-service/country/header" },
        updateCountryHeader: { api: "country-service/country/header" },
        searchCountryHeader: { api: "country-service/country/header/search/" },

        //payment service
        getPaymentDetails : { api : "8810/payment/api/search"},
        createTransaction : { api : "8810/payment/api/create"},
        updateTransaction : { api : "8810/payment/api/update"} ,
        getTransaction : {api : "8810/payment/api/get"},
        verifyTransaction : {api : "8810/payment/api/verify"},
        deleteTransaction : {api : "8810/payment/api/remove"},
        getPaymentMethods : {api : "8810/payment/api/paymentMethod"},
        getTransactionTypes : {api : "8810/payment/api/transactionType"},

        //customer service
        

        //fitnessService
        createFitness : { api : "7777/fitness/api/create"},
        updateFitness : { api : "7777/fitness/api/update"},
        searchFitness : { api : "7777/fitness/api/search"},
        getFitness : { api : "7777/fitness/api/get"},
        deleteFitness : { api : "7777/fitness/api/remove"},
        getMembershipTypes : { api : "7777/fitness/api/membership"},
        verifyFitness : { api : "7777/fitness/api/verify"},

        //country Detail service
        getCountryDetails: { api: "country-service/country/details" },
        getCountryDetailById: { api: "country-service/country/details/id" },
        createCountryDetail: { api: "country-service/country/details" },
        updateCountryDetail: { api: "country-service/country/details" },
        deleteCountryDetail: { api: "country-service/country/details/delete" },
        searchCountryDetail: { api: "country-service/country/details/search/" },
        verifyCountryDetail: { api: "country-service/country/details/verify" },
        rejectCountryDetail: { api: "country-service/country/details/reject" },
        getToBeVerifyData: { api: "country-service/country/details/verify" },
        draftVersionCheck: { api: "country-service/country/details/draftVersionExist" },

        //Department service
        getDepartments: { api: "department-service/department/header" },
        getVerifiedDepartments: { api: "department-service/department/header/verified" },
        getDepartmentById: { api: "department-service/department/header/id" },
        createDepartment: { api: "department-service/department/header" },
        updateDepartment: { api: "department-service/department/header" },
        deleteDepartment: { api: "department-service/department/header/delete" },
        searchDepartment: { api: "department-service/department/header/search/" },
        verifyDepartment: { api: "department-service/department/header/verify" },
        rejectDepartment: { api: "department-service/department/header/reject" },
        getToBeVerifyDepartmentData: { api: "department-service/department/header/verify" },


        //SignatureLimit service
        getSignatureLimits: { api: "signature-service/signature/header" },
        getSignatureLimitById: { api: "signature-service/signature/header/id/" },
        createSignatureLimit: { api: "signature-service/signature/header" },
        updateSignatureLimit: { api: "signature-service/signature/header" },
        deleteSignatureLimit: { api: "signature-service/signature/header/delete" },
        searchSignatureLimit: { api: "signature-service/signature/header/search/" },
        verifySignatureLimit: { api: "signature-service/signature/header/verify" },
        rejectSignatureLimit: { api: "signature-service/signature/header/reject" },
        getToBeVerifySignatureLimit: { api: "signature-service/signature/header/verify" },




        //productCode service
        createProductCodeHeader: { api: "product-service/product/header" },
        getProductCodeDetailById: { api: "product-service/product/header/id/" },
        updateProductCodeDetail: { api: "product-service/product/header" },
        getToBeVerifyProductCodeData: { api: "product-service/product/header/verify" },
        verifyProductCodeDetails: { api: "product-service/product/header/verify" },
        deleteProductCodeDetail: { api: "product-service/product/header/delete" },
        rejectProductCodeDetail: { api: "product-service/product/header/reject" },
        deleteProductDetail: { api: "product-service/product/header/delete" },

        //Security Group
        getSecurityGroupTable: { api: "8812/security-service/security/securityGroup/userGroupSearch" },
        updateSecurityGroup: { api: "8812/security-service/security/securityGroup/updateGroup" },
        deleteSecurityGroupConfirm: { api: "8812/security-service/security/securityGroup/deleteGroup" },
        verifySecurityGroup: { api: "8812/security-service/security/securityGroup/verifyGroup" },
        reActivateSecurityGroup: { api: "8812/security-service/security/securityGroup/reActivateGroup" },
        getSecurityGroupUpdateDataById: { api: "8812/security-service/security/securityGroup/getDataById" },

        //Security Permission
        getSecurityPermissionGroupList: { api: "8812/security-service/security/securityPermission/groupDropDown" },
        getSecurityPermissionTable: { api: "8812/security-service/security/securityPermission/getTableData" },
        saveSecurityPermission: { api: "8812/security-service/security/securityPermission/saveGroupScreenPermission" },
        addNewSecurityPermissionGroup: { api: "8812/security-service/security/securityPermission/createGroup" },

        //Security User Log report

        getSecurityUserLogTable: { api: "8812/security-service/security/securityUserLog/search" },
        securityUserLogExcelDownload: { api: "8812/security-service/security/securityUserLog/excelDownload" },
        securityUserLogPdfDownload: { api: "8812/security-service/security/securityUserLog/pdfDownload" },


        //outgoing credit transaction

        searchOutgoingCreditTransfer: { api: "outgoing-credit-transfer-service/outgoingCreditTransfer/header/search/" },
        createOutgoingCreditTransfer: { api: "outgoing-credit-transfer-service/outgoingCreditTransfer/header" },
        creditorDetails: { api: "outgoing-credit-transfer-service/outgoingCreditTransfer/header" },
        creditorDetailsById: { api: "outgoing-credit-transfer-service/outgoingCreditTransfer/header/key" },
        updateOutgoingCreditTransfer: { api: "outgoing-credit-transfer-service/outgoingCreditTransfer/header" },
        verifyCreditorDetails: { api: "outgoing-credit-transfer-service/outgoingCreditTransfer/header/verify" },
        rejectCreditorDetails: { api: "outgoing-credit-transfer-service/outgoingCreditTransfer/header/reject" },
        cancelCreditorDetails: { api: "outgoing-credit-transfer-service/outgoingCreditTransfer/header/cancel" },
        refundCreditorDetails: { api: "outgoing-credit-transfer-service/outgoingCreditTransfer/header/refund" },
        creditorDetailsLog: { api: "outgoing-credit-transfer-service/outgoingCreditTransfer/header/id" },
        creditorDetailsPacMessage: { api: "outgoing-credit-transfer-service/outgoingCreditTransfer/header/message/id" },
        userDepartmentDropdown: { api: "outgoing-credit-transfer-service/outgoingCreditTransfer/header/dept/departmentDropDown" },
        toBeVerifiedOTC: { api: "outgoing-credit-transfer-service/outgoingCreditTransfer/header/verifydata" },
        displayOutgoingCreditTransfer: { api: "outgoing-credit-transfer-service/outgoingCreditTransfer/header" },
        printPdfCreditorDetails: { api: "outgoing-credit-transfer-service/outgoingCreditTransfer/header/printPdf" },
        verifyCancelOrRefundOct: { api: "outgoing-credit-transfer-service/outgoingCreditTransfer/header/verifyCancelAndRefund" },
        downloadPacsMessage: { api: "outgoing-credit-transfer-service/outgoingCreditTransfer/header/downloadPacsMessage" },
        debitorDetails: { api: "outgoing-credit-transfer-service/outgoingCreditTransfer/header/debit" },
        getPaymentBicDetail: { api: "bic-service/bic/details/payment/" },
        proxyAccountDetails: { api: "outgoing-credit-transfer-service/outgoingCreditTransfer/header/proxy" },
        getToBankList: { api: "outgoing-credit-transfer-service/outgoingCreditTransfer/header/getToBankList" },

        //incoming credit transaction

        incomingTransationLog: { api: "incoming-credit-transfer-service/incomingCreditTransfer/log" },
        displayIncomingTransationLog: { api: "incoming-credit-transfer-service/incomingCreditTransfer" },
        printIncomingTransactionDetails: { api: "incoming-credit-transfer-service/incomingCreditTransfer/printPdf" },

        //instant payment
        getProxyDetails: { api: "proxy-service/proxy/apiEnquiry/search" },
        addProxyetail: { api: "proxy-service//proxy/apiEnquiry" },
        createProxyDetails: { api: "proxy-service/proxy/header/create" },
        updateProxyDetails: { api: "proxy-service/proxy/header/update" },
        getProxyDetailsData: { api: "proxy-service/proxy/header/getProxyDetailsData" },
        verifyProxyDetails: { api: "proxy-service/proxy/header/verifyProxyDetails" },
        deleteProxyDetails: { api: "proxy-service/proxy/header/deleteProxyDetails" },
        proxyCustomerAccountDetails: { api: "proxy-service/proxy/header/proxy/" },

        //File System

        getFileSystemTable: { api: "adapter-service/fileSystem/search" },
        createFileSystem: { api: "adapter-service/fileSystem/create" },
        getFileSystemById: { api: "adapter-service/fileSystem/getById" },
        getVerifyFileSystemById: { api: "adapter-service/fileSystem/getVerifyById" },
        updateFileSystem: { api: "adapter-service/fileSystem/update" },
        verifyFileSystem: { api: "adapter-service/fileSystem/verify" },
        deleteFileSystem: { api: "adapter-service/fileSystem/delete" },

        //Network_Definition

        getNetworkDefinitionTable: { api: "adapter-service/nwdftn/details/search" },
        getBankIdHeaders: { api: "adapter-service/nwdftn/details/getList" },
        createNwDeftnDetail: { api: "adapter-service/nwdftn/details" },
        getNwDeftnDetailById: { api: "adapter-service/nwdftn/details/getNwDeftnDetailById" },
        updateNwDeftnDetail: { api: "adapter-service/nwdftn/details" },
        verifyNwDeftnDetail: { api: "adapter-service/nwdftn/details/verify" },
        deleteNwDeftnDetail: { api: "adapter-service/nwdftn/details/delete" },
        getAdapterIdList: { api: "adapter-service/nwdftn/details/getAdapterIdDrop" },
        getNetworkVerifyDataById: { api: "adapter-service/nwdftn/details/verify" },
        rejectNwDefinition: { api: "adapter-service/nwdftn/details/reject" },
        deleteNwDefinition: { api: "adapter-service/nwdftn/details/delete" },
        //Web Service Definition

        webServiceDataTableUrl: { api: "adapter-service/webService/details/search" },
        createWebServiceDetail: { api: "adapter-service/webService/details/create" },
        deleteWebServiceDetail: { api: "adapter-service/webService/details/delete" },
        updateWebServiceDetail: { api: "adapter-service/webService/details/update" },
        rejectWebServiceDetail: { api: "adapter-service/webService/details/reject" },
        confirmDeleteWebServiceDetail: { api: "adapter-service/webService/details/confirmDelete/" },
        verifyWebServiceDetail: { api: "adapter-service/webService/details/verify" },
        getWebServiceDetail: { api: "adapter-service/webService/details/id" },
        getToBeVerifyWebServiceData: { api: "adapter-service/webService/details/verify" },

        //Transaction Details
        getIncomingTransactionDetails: { api : "8805/liquidity-service/transactionDetails/getIncomingTransact"},
        getOutgoingTransactionDetails: { api : "8805/liquidity-service/transactionDetails/getOutgoingTransact"},


        //Dash Board

        getDashBoardTodayTable: { api: "8805/liquidity-service/dashBoard/getList" },
        getLiquidityChartData:{api: "8805/liquidity-service/dashBoard/graph"},
        getDashBoardData:{api:"8805/liquidity-service/dashBoard/data"},

        //MQM Definition

        getMqmDefinitionTable: { api: "adapter-service/mqmDefinition/mqmDefinitionSearch" },
        addNewMqmDefinition: { api: "adapter-service/mqmDefinition/mqmDefinitionCreate" },
        updateMqmDefinition: { api: "adapter-service/mqmDefinition/mqmDefinitionUpdate" },
        deleteMqmDefinition: { api: "adapter-service/mqmDefinition/mqmDefinitionDelete" },
        verifyMqmDefinition: { api: "adapter-service/mqmDefinition/mqmDefinitionVerify" },
        getUpdateDataById: { api: "adapter-service/mqmDefinition/getUpdateDataById" },
        verifyMQM1: { api: "adapter-service/mqmDefinition/verify" },
        getVerifyDataById: { api: "adapter-service/mqmDefinition/verify" },
        rejectMqmDefinition: { api: "adapter-service/mqmDefinition/reject" },

        // Event Code Definition

        getEventCodeTable: { api: "adapter-service/eventCode/search" },
        getServiceIdList: { api: "adapter-service/eventCode/getServiceIdDrop" },
        getProductIdList: { api: "adapter-service/eventCode/getProductIdDrop" },
        createEventCode: { api: "adapter-service/eventCode/create/data-load" },
        updateEventCode: { api: "adapter-service/eventCode/update/data-load" },
        verifyEventCode: { api: "adapter-service/eventCode/verify" },
        deleteEventCode: { api: "adapter-service/eventCode/delete" },
        uploadLogo: { api: "adapter-service/eventCode/uploadLogo" },
        getEventCodeyById: { api: "adapter-service/eventCode/getEventCodeyById" },
        evntCodeLogoDownload: { api: "adapter-service/eventCode/download" },
        getEventCodeVerifyData: { api: "adapter-service/eventCode/verifyData" },
        rejectEventCode: { api: "adapter-service/eventCode/reject" },

        //TCP IP Service

        getTcpIpTable: { api: "adapter-service/TCP-IP/search" },
        deleteTcpIpDefinition: { api: "adapter-service/TCP-IP/delete" },
        verifyTcpIpDefinition: { api: "adapter-service/TCP-IP/verify" },
        getTcpIpDefVerifyById: { api: "adapter-service/TCP-IP/verify" },
        createTcpIpDefinition: { api: "adapter-service/TCP-IP" },
        updateTcpIpDefinition: { api: "adapter-service/TCP-IP" },
        getTcpIpDefById: { api: "adapter-service/TCP-IP/id" },
        rejectTcpIpDef: { api: "adapter-service/TCP-IP/reject" },

        //channel definition

        getBankIdDropdown: { api: "adapter-service/channel/bankIdDropdown" },
        deleteChannelDefinition: { api: "adapter-service/channel/delete" },
        getChannelDefById: { api: "adapter-service/channel/id" },
        verifyChannelDefinition: { api: "adapter-service/channel/verify" },
        createChannelDefinition: { api: "adapter-service/channel" },
        updateChannelDefinition: { api: "adapter-service/channel" },
        getChannelDefVerifyById: { api: "adapter-service/channel/verify" },
        channelDefDataTableUrl: { api: "adapter-service/channel/search" },
        rejectChannelDef: { api: "adapter-service/channel/reject" },

        //iban check

        getIBANCheckTable: { api: "adapter-service/IBANCheck/search" },
        deleteIBANCheck: { api: "adapter-service/IBANCheck/delete" },
        verifyIBANCheck: { api: "adapter-service/IBANCheck/verify" },
        createIBANCheck: { api: "adapter-service/IBANCheck" },
        updateIBANCheck: { api: "adapter-service/IBANCheck" },
        getIBANCheckById: { api: "adapter-service/IBANCheck/id" },
        getIBANCheckVerifyById: { api: "adapter-service/IBANCheck/verify" },
        getBicList: { api: "adapter-service/IBANCheck/bicDropdown" },
        rejectIBANCheck: { api: "adapter-service/IBANCheck/reject" },


        //bic service

        getBicDetailsTable: { api: "bic-service/bic/details/search" },
        createBicDetail: { api: "bic-service/bic/details" },
        getBicDetailById: { api: "bic-service/bic/details" },
        getBicDetail: { api: "bic-service/bic/details/id" },
        updateBicDetail: { api: "bic-service/bic/details" },
        deleteBicDetail: { api: "bic-service/bic/details/delete" },
        verifyBicDetail: { api: "bic-service/bic/details/verify" },
        verifiedBicDetail: { api: "bic-service/bic/details/verified" },
        deleteVerification: { api: "bic-service/bic/details/deleteVerify " },
        verifiedIpsBicDetail: { api: "bic-service/bic/details/verified/ips" },
        rejectBicDetail: { api: "bic-service/bic/details/reject" },

        //Notification Service
        getNotifications: { api: "notification-service/notification/taskList?" },
        getNotificationsOfDepartment: { api: "department-service/department/header/byNotificationId?notificationId=" },
        getNotificationsOfWebService: { api: "adapter-service/webService/details/byNotificationId?notificationId=" },
        getNotificationsOfMqmDefinition: { api: "adapter-service/mqmDefinition/byNotificationId?notificationId=" },
        getNotificationsOfCountry: { api: "country-service/country/details/byNotificationId?notificationId=" },
        getNotificationsOfSignature: { api: "signature-service/signature/header/byNotificationId?notificationId=" },
        getNotificationsOfProductCode: { api: "product-service/product/header/byNotificationId?notificationId=" },
        getNotificationsOfEventCode: { api: "adapter-service/eventCode/byNotificationId?notificationId=" },
        getNotificationsOfIBANcheck: { api: "adapter-service/IBANCheck/byNotificationId?notificationId=" },
        getNotificationsOfChannelDef: { api: "adapter-service/channel/byNotificationId?notificationId=" },
        getNotificationsOfTCPIPDef: { api: "adapter-service/TCP-IP/byNotificationId?notificationId=" },
        getNotificationsOfFileSystemServiceDef: { api: "adapter-service/fileSystem/byNotificationId?notificationId=" },
        getNotificationsOfBankCode: { api: "bic-service/bic/details/byNotificationId?notificationId=" },
        getNotificationsOfSecurityGroup: { api: "8812/security-service/security/securityGroup/byNotificationId?notificationId=" },
        getNotificationsOfNetworkDefinition: { api: "adapter-service/nwdftn/details/byNotificationId?notificationId=" },
        getNotificationsOfErrorNotification: { api: "error-notification-service/notification/definition/byNotificationId?notificationId=" },
        getNotificationsOfExternalErrorCode: { api: "external-errorcode-service/errorcode/definition/byNotificationId?notificationId=" },
        getNotificationsOfCurrencySpread: { api: "adapter-service/currencySpread/byNotificationId?notificationId=" },
        getNotificationsOfSadadMoi: { api: "sadad-service/moi/byNotificationId?notificationId=" },
        getNotificationsOfOneTimePay: { api: "sadad-service/onetimebillpayment/byNotificationId?notificationId=" },
        getNotificationsOfSI: { api: "sadad-service/standingInstrcution/byNotificationId?notificationId=" },
        getNotificationsOfSadadBiller: { api: "sadad-service/biller/byNotificationId?notificationId=" },
        getNotificationsOfNOTDefinition: { api: "adapter-service/notify/byNotificationId?notificationId=" },
        getNotificationCurrencyCutOffDef: { api: "adapter-service/currencyCutofDefinition/byNotificationId?notificationId=" },
        getNotificationsOfAccountDefinition: { api: "adapter-service/accountDefinition/byNotificationId?notificationId=" },
        getNotificationsOfBusinessDate: { api: "adapter-service/businessDate/byNotificationId?notificationId=" },
        //Security Service
        getsecurityButtonPermission: { api: "8812/security-service/security/securityPermission/buttonPermission?" },


        //Stand In Process
        accountDetailsDataTableUrl: { api: "stand-in-process-service/standInProcess/search" },

        //audit Log
        auditLogDataTableUrl: { api: '8811/psh-identity-service/user/audit/search' },

        //Currency Spread
        verifiedDropDown: { api: 'adapter-service/currencySpread/getDropDown' },
        createCurrencySpread: { api: 'adapter-service/currencySpread' },
        deleteCurrencySprd: { api: 'adapter-service/currencySpread/delete' },
        getCurrencySprdVerifyById: { api: 'adapter-service/currencySpread/verify' },
        verifyCurrSpread: { api: 'adapter-service/currencySpread/verify' },
        rejectCurrSpread: { api: 'adapter-service/currencySpread/reject' },
        getCurrSpreadtById: { api: 'adapter-service/currencySpread/id' },
        updateCurrSpread: { api: 'adapter-service/currencySpread' },
        //Error Notification Service

        //Error Notification Service

        createNotificationDef: { api: "error-notification-service/notification/definition" },
        getToBeVerifiedNotifyDefData: { api: "error-notification-service/notification/definition/verify" },
        deleteNotifyDefDetail: { api: "error-notification-service/notification/definition/delete" },
        verifyNotificationDefDetails: { api: "error-notification-service/notification/definition/verify" },
        deleteNotificationDefDetail: { api: "error-notification-service/notification/definition/delete" },
        getNotificationDefById: { api: "error-notification-service/notification/definition/id/" },
        updatNotificationDefDetail: { api: "error-notification-service/notification/definition" },
        rejectNotificationDef: { api: "error-notification-service/notification/definition/reject" },

        //Error message
        getErroMessageById: { api: "error-notification-service/notification/message/id/" },
        downloadResponseXml: { api: "error-notification-service/notification/message/download/" },

        //productService
        getAllBankId: { api: "error-notification-service/productservice/bankId" },
        getAllProductId: { api: "error-notification-service/productservice/getProductId" },
        getAllServiceId: { api: "error-notification-service/productservice/getServiceId" },

        //Error code service
        createExternalErrorCode: { api: "external-errorcode-service/errorcode/definition" },
        getToBeVerifiedExternalErrCdData: { api: "external-errorcode-service/errorcode/definition/verify" },
        verifyExternalErrorCode: { api: "external-errorcode-service/errorcode/definition/verify" },
        //deteteExternalErrorCode : {api : "external-errorcode-service/errorcode/definition/delete"},
        rejectExternalErrorCode: { api: "external-errorcode-service/errorcode/definition/reject" },
        deleteExternalErrorCode: { api: "external-errorcode-service/errorcode/definition/delete" },
        getExternalErrorCodeById: { api: "external-errorcode-service/errorcode/definition/id/" },
        updateExternalErrorCode: { api: "external-errorcode-service/errorcode/definition" },
        saveExcelSheetForErrorCode: { api: "external-errorcode-service/errorcode/definition/excelUpload" },

        //Workflow services
        saveWorkflow: { api: "mapper-service/workflow" },
        workflowList: { api: "mapper-service/workflow/search" },


        //parameter notification services
        notifDefSearchDataTableUrl: { api: "adapter-service/notify/searchNotifyDef" },
        deleteNotDef: { api: "adapter-service/notify/notDefinitionDelete" },
        getVerifyDataByIdNotDef: { api: "adapter-service/notify/verifyData" },
        verifyNOTDEF1: { api: "adapter-service/notify/verify" },
        rejectNOTDefinition: { api: "adapter-service/notify/reject" },
        addNewNotifDefinition: { api: "adapter-service/notify/notificationDefinitionCreate" },
        getUpdateDataByIdNOTDEF: { api: "adapter-service/notify/getUpdateDataById" },
        updateNOTDefinition: { api: "adapter-service/notify/notifyDefinitionUpdate" },

        //Notification Messages
        getNotificationsMessagesTable: { api: "adapter-service/notifiationsMessages/search" },
        getMessageList: { api: "adapter-service/notifiationsMessages/getMessageList" },

        //Standin Payments
        getStandinPaymentsTable: { api: "stand-in-process-service/standinPayment/list/search" },
        userDeptmentDropdown: { api: "stand-in-process-service/standinPayment/list/dept/departmentDropDown" },
        displayStandInpayments: { api: "stand-in-process-service/standinPayment/list" },

        //Settlement History
        getSettlementHistoryTable: { api: "stand-in-process-service/settlementHistory/search" },

        //Service Status
        getServiceStatusTable: { api: "sarie-stream-service/serviceStatus/search" },
        startService: { api: "sarie-stream-service/serviceStatus/startService" },
        stopService: { api: "sarie-stream-service/serviceStatus/stopService" },

        //Rest Service Definition

        restServiceDataTableUrl: { api: "adapter-service/restService/details/search" },
        createRestServiceDetail: { api: "adapter-service/restService/details/create" },
        deleteRestServiceDetail: { api: "adapter-service/restService/details/delete" },
        getRestServiceDetail: { api: "adapter-service/restService/details/id" },

        // Sadad One Time Bill Payment

        getBillerNamesOneTimePayment: { api: "sadad-service/onetimebillpayment/getBillerNames" },
        billerValidateOneTimePayment: { api: "sadad-service/onetimebillpayment/billerValidate" },
        getDueAmountOneTimePayment: { api: "sadad-service/onetimebillpayment/getDueAmount" },
        getAccountListOneTimePayment: { api: "sadad-service/onetimebillpayment/getAccountList" },
        validateOneTimePayment: { api: "sadad-service/onetimebillpayment/validate" },
        createOneTimePayment: { api: "sadad-service/onetimebillpayment" },

        //Sadad - Transaction Enquiry
        getSadadTranEnq: { api: "sadad-service/onetimebillpayment/search" },
        getSadadTransactionById: { api: "sadad-service/onetimebillpayment/getKey" },
        sendToRepairTransaction: { api: "sadad-service/onetimebillpayment/repair" },
        rejectSadadTransaction: { api: "sadad-service/onetimebillpayment/reject" },
        repairSadadTransaction: { api: "sadad-service/onetimebillpayment/repair" },
        verifySadadTransaction: { api: "sadad-service/onetimebillpayment/verify" },
        processPaymentUpload: { api: "sadad-service/onetimebillpayment/processBulkPayment" },
        getSadadTransactionEnquiryAccountDetails: { api: "sadad-service/onetimebillpayment/getAccountDetail/" },
        getSadadTransactionEnquiryEventDetails: { api: "sadad-service/onetimebillpayment/getEventDetail/" },
        downloadSadadEventsMessage: { api: "sadad-service/onetimebillpayment/downloadEventAndPsr" },
        getSadadTransactionEnquiryDetails: { api: "sadad-service/onetimebillpayment/getTransactionDetail/" },

        //sadadMOI
        getMoiServiceListForUSer: { api: "sadad-service/moi/getServiceType" },
        getMoiSubService: { api: "sadad-service/moi/getSubServiceType" },
        getSearchAccntDropDown: { api: "sadad-service/moi/getSearchAccntDropDown" },
        getMoiById: { api: "sadad-service/moi/getKey" },
        getMoiDynamicField: { api: "sadad-service/moi/loadDynamicFields" },
        getMoiDetails: { api: "sadad-service/moi/getMoiDetails/" },
        getDebtAccountList: { api: "sadad-service/moi/getAccountList" },
        getFileReference: { api: "sadad-service/moi/getDefaultReference/" },
        getMoiDueAmount: { api: "sadad-service/moi/getDueAmount" },
        getMoiEnquiry: { api: "sadad-service/moi/getMoiEnquiry" },
        moiPayment: { api: "sadad-service/moi" },
        moiMakePayment: { api: "sadad-service/moi/create" },
        moiValidateBalance: { api: "sadad-service/moi/validateBalance" },
        moiPaymentVaidate: { api: "sadad-service/moi/createValidate" },
        verifySadadMoi: { api: "sadad-service/moi/verify" },
        moiDelete: { api: "sadad-service/moi/delete" },
        moiRefund: { api: "sadad-service/moi/refund/create" },
        checkIsRefundApplicable: { api: "sadad-service/moi/refund/getKey/" },
        bulkUploadSadadMoi: { api: "sadad-service/moi/processBulkPayment" },
        getMoiServiceTypesList: { api: "sadad-service/moi/getServiceTypesList" },

        //sadad-standing instruction
        getStandingInstructionTable: { api: "sadad-service/standingInstrcution/search" },
        getAccountListStandingInstruction: { api: "sadad-service/standingInstrcution/getAccountList" },
        validateSI: { api: "sadad-service/standingInstrcution/validate" },
        createSI: { api: "sadad-service/standingInstrcution" },
        getSi: { api: "sadad-service/standingInstrcution/getKey" },
        verifyStandingInstrtuction: { api: "sadad-service/standingInstrcution/verify" },
        rejectStandingInstrtuction: { api: "sadad-service/standingInstrcution/reject" },
        updateSi: { api: "sadad-service/standingInstrcution" },
        bulkUploadStandingInstruction: { api: "sadad-service/standingInstrcution/processBulkStandingInstruction" },

        // Sadad Bill Maintenance
        getSadadBillTable: { api: "sadad-service/biller/search" },
        createSadadBiller: { api: "sadad-service/biller" },
        updateSadadBiller: { api: "sadad-service/biller" },
        billerValidate: { api: "sadad-service/biller/validate" },
        getBillerById: { api: "sadad-service/biller/getBiller" },
        verifySadadBiller: { api: "sadad-service/biller/mulipleVerify" },
        rejectSadadBiller: { api: "sadad-service/biller/mulipleReject" },
        repairSadadBiller: { api: "sadad-service/biller/mulipleRepair" },
        processBillUpload: { api: "sadad-service/biller/processBulkPayment" },

        //bulk payment
        getAccountListBulkPayment: { api: "sadad-service/bulkPayment/getAccountList" },
        intiateBulkPayment: { api: "sadad-service/bulkPayment/intiatePayment" },
        validateBulkPayment: { api: "sadad-service/bulkPayment/validatePayBill" },
        processBulkPayment: { api: "sadad-service/bulkPayment/create" },


        //currency cut-of Definition
        channelCutOfTableUrl: { api: "adapter-service/currencyCutofDefinition/search" },
        getProductIdDropDwn: { api: "adapter-service/currencyCutofDefinition/getProductIdDropdown" },
        createCurrencyCutOf: { api: "adapter-service/currencyCutofDefinition/create" },
        getCurrencyCutOffDetails: { api: "adapter-service/currencyCutofDefinition/getById" },
        updateCurrencyCutOff: { api: "adapter-service/currencyCutofDefinition/update" },
        getVerifycurrencyCutById: { api: "adapter-service/currencyCutofDefinition/getVerifyById" },
        verifyCurrencyCutOffDef: { api: "adapter-service/currencyCutofDefinition/verify" },

        //product and service
        getProductsAndServicesTable: { api: "adapter-service/productsAndServices/getProducts" },
        getProductsAndServices: { api: "adapter-service/productsAndServices/getProduct" },

        //Holiday
        holidaysTable: { api: "adapter-service/holidays/getHolidays" },
        createHoliday: { api: "adapter-service/holidays/create" },
        getHoliday: { api: "adapter-service/holidays/holiday" },
        verifyHoliday: { api: "adapter-service/holidays/verify" },
        deleteHoliday: { api: "adapter-service/holidays/holiday" },
        updateHoliday: { api: "adapter-service/holidays/update" },

        //Business Date
        getBusinessDateTable: { api: "adapter-service/businessDate/search" },
        verifiedDropDownBusinessDateProductId: { api: 'adapter-service/businessDate/getDropDownProductId' },
        createBusinessDate: { api: 'adapter-service/businessDate' },
        getBusinessDateById: { api: "adapter-service/businessDate/getById" },
        updateBusinessDate: { api: "adapter-service/businessDate/update" },
        getVerifyBusinessDateById: { api: "adapter-service/businessDate/getVerifyById" },
        verifyBusinessDate: { api: "adapter-service/businessDate/verify" },

        //account definition
        accountDefDataTableUrl: { api: "adapter-service/accountDefinition/search" },
        productDropDown: { api: "adapter-service/accountDefinition/getProductIdDropDown" },
        acTypeDropDown: { api: "adapter-service/accountDefinition/getAccTypeDropDown" },
        deleteAccountDef: { api: "adapter-service/accountDefinition/delete" },
        createAccountDefinition: { api: "adapter-service/accountDefinition" },
        getAccountDefById: { api: "adapter-service/accountDefinition/getById" },
        updateAccountDefinition: { api: "adapter-service/accountDefinition/update" },
        getVerifyAccountDefById: { api: "adapter-service/accountDefinition/getVerifyById" },
        verifyAccountDefinition: { api: "adapter-service/accountDefinition/verify" },
        deleteAccountDefinition: { api: "adapter-service/accountDefinition/delete" },

        //Sarie Outgoing Cust Payment

        getOutGoingCustomerPaymentList: { api: "sarie-service/outgoingCustomerPay/search" },
        getBankIdDropDown: { api: "sarie-service/outgoingCustomerPay/bankIds" },
        getDebitAccountDropDown: { api: "sarie-service/outgoingCustomerPay/debitAccounts" },
        getBenBicList: { api: "sarie-service/outgoingCustomerPay/getBenBicList" },
        createCustmerOutgoingPayment: { api: "sarie-service/outgoingCustomerPay/create" },
        getOutgoingCstPayById: { api: "sarie-service/outgoingCustomerPay/getById" },
        updateOutgoingCstPayment: { api: "sarie-service/outgoingCustomerPay/update" },
        verifyOutgoingCustPayment: { api: "sarie-service/outgoingCustomerPay/verify" },
        canlcelOutgoingCustPayment: { api: "sarie-service/outgoingCustomerPay/cancel" },
        deleteOutgoingCustPayment: { api: "sarie-service/outgoingCustomerPay/delete" },
        getPopList: { api: "sarie-service/outgoingCustomerPay/getPopList" },
        getNotificationsOutgoingCustomerPayment: { api: "sarie-service/outgoingCustomerPay/byNotificationId?notificationId=" },
        repairOutgoingCstPayment: { api: "sarie-service/outgoingCustomerPay/repair" },
        getBicByIbanCode: { api: "sarie-service/outgoingCustomerPay/byIbanCode" },
        getOutgoingCustServiceIdList: { api: "sarie-service/outgoingCustomerPay/getServiceId" },
        //Ingterbank Payment

        getNotificationsInterbankPayment: { api: "sarie-service/interbankPay/byNotificationId?notificationId=" },
        getInterbankPaymentList: { api: "sarie-service/interbankPay/search" },
        createInterbankPayment: { api: "sarie-service/interbankPay/create" },
        getInterbankPayById: { api: "sarie-service/interbankPay/getById" },
        updateInterbankPayment: { api: "sarie-service/interbankPay/update" },
        verifyInterbankPayment: { api: "sarie-service/interbankPay/verify" },
        canlcelInterbankPayment: { api: "sarie-service/interbankPay/cancel" },
        deleteInterbankPayment: { api: "sarie-service/interbankPay/delete" },
        getValueDateDefault: { api: "sarie-service/interbankPay/getValueDate" },
        getBenBicList2: { api: "sarie-service/RTGSBulkEnquiry/getBicList" },
        getBankIdDropDown2: { api: "sarie-service/interbankPay/getBankIdDropDown" },
        getOrderInstAccDetails: { api: "sarie-service/interbankPay/getOrderingAccountDetail/" },
        getInterbankPaymentOrderingAccountDetail: { api: "sarie-service/interbankPay/getInterbankPaymentOrderingAccountDetail/" },
        generateTransactionReference: { api: "sarie-service/interbankPay/generateTransactionReference" },
        validateSenderToRecInfo: { api: "sarie-service/interbankPay/validateSenderToRecInfo" },
        getIbanValidate: { api: "sarie-service/interbankPay/getIbanValidate/" },
        getInterbankIbanValidate: { api: "sarie-service/interbankPay/getInterbankIbanValidate/" },
        repairInterbankPayment: { api: "sarie-service/interbankPay/repair" },
        getInterbankServiceIdList: { api: "sarie-service/interbankPay/getServiceId" },

        //Sarie Stream Defiition
        getStreamDefinitionTable: { api: "sarie-service/streamDefinition/streamDefinitionSearch" },
        startStream: { api: "sarie-service/streamDefinition/startStream" },
        stopStream: { api: "sarie-service/streamDefinition/stopStream" },


        //outgoing bulk payment enquiry
        getChannelIds: { api: "sarie-service/outgoingBulkPaymentEnquiry/getChannelIds" },
        getproductIds: { api: "sarie-service/outgoingBulkPaymentEnquiry/getProductIds" },
        getserviceIds: { api: "sarie-service/outgoingBulkPaymentEnquiry/getServiceIds" },

        //OutgoingTransactionEnquiry
        getOutgoingTransactionEnquiryTable: { api: "sarie-service/outgoingTransactionEnquiry/search" },
        getOutgoingTransactionEnquiryDetails: { api: "sarie-service/outgoingTransactionEnquiry/getTransactionDetail/" },
        getOutgoingTransactionEnquiryAccountDetails: { api: "sarie-service/outgoingTransactionEnquiry/getAccountDetail/" },
        getOutgoingTransactionEnquiryEventDetails: { api: "sarie-service/outgoingTransactionEnquiry/getEventDetail/" },
        getRTGSBulkEnquiryTable: { api: "sarie-service/RTGSBulkEnquiry/search" },
        getPaymentTypes: { api: "sarie-service/RTGSBulkEnquiry/getPaymentTypes" },
        getBicListNew: { api: "sarie-service/RTGSBulkEnquiry/getBicList" },
        downloadOutgoingEventsMessage: { api: "sarie-service/outgoingTransactionEnquiry/downloadEventAndPsr" },
        getBankId: { api: "sarie-service/outgoingTransactionEnquiry/getBankIdDropDown" },
        getPaymentType: { api: "sarie-service/outgoingTransactionEnquiry/getPaymentTypeDropDown" },
        cancelTransaction: { api: "sarie-service/cancelPayment/cancelPayment" },
        verifyCancellation: { api: "sarie-service/cancelPayment/cancelVerify" },
        cancelBulkTransaction: { api: "sarie-service/cancelPayment/cancelBulkPayment" },
        verifyBulkCancellation: { api: "sarie-service/cancelPayment/cancelBulkVerify" },
        outgoingTransactionEnquiryDownload: { api: "sarie-service/outgoingTransactionEnquiry/downloadData" },

        //sadad
        getSadadDetails: { api: "sarie-service/sadad/getTransactionDetail/" },
        getSadadAccountDetails: { api: "sarie-service/sadad/getAccountDetail/" },
        getSadadEventDetails: { api: "sarie-service/sadad/getEventDetail/" },
        sadadDownloadEventsMessage: { api: "sarie-service/sadad/downloadEventAndPsr" },
        sadadDownload: { api: "sarie-service/sadad/downloadData" },



        //Sadad Refund
        getSadRfDetails: { api: "sarie-service/sadadRefund/getSadRfTransactionDetail" },
        sadadRfDownload: { api: "sarie-service/sadadRefund/downloadData" },
        getSadadRfDetails: { api: "sarie-service/sadadRefund/getSadRfTransactionDetail/" },
        getSadadRfAccountDetails: { api: "sarie-service/sadadRefund/getAccountDetail/" },


        //Payroll Detail Enquiry
        getPayrollEnquriyHdrDetails: { api: "payroll-detail-service/payroll/search" },
        getPayrollTransactionDetails: { api: "payroll-detail-service/payroll/getPayrollHdrDet/" },
        getPayrollRecordEnquiryDetails: { api: "payroll-detail-service/payrollBulk/search" },
        getPayrollEmployeeRecordDetails: { api: "payroll-detail-service/payrollBulk/getPayrollRecordDet/" },
        getPayrollHeaderEventDetails: { api: "payroll-detail-service/payroll/getEventDetail/" },
        downloadPayrollEventsMessage: { api: "payroll-detail-service/payroll/downloadEventAndPsr" },
        getPayrollRecordEnquiryAccountDetails: { api: "payroll-detail-service/payrollBulk/getAccountDetail/" },
        getPayrollRecordEventDetails: { api: "payroll-detail-service/payrollBulk/getEventDetail/" },





        //incoming
        getIncomingTransactionEnquiryTable: { api: "sarie-service/incomingTransactionEnquiry/search" },
        getIncomingTransactionEnquiryDetails: { api: "sarie-service/incomingTransactionEnquiry/getTransactionDetail/" },
        getIncomingTransactionEnquiryAccountDetails: { api: "sarie-service/incomingTransactionEnquiry/getAccountDetail/" },
        getIncomingTransactionEnquiryEventDetails: { api: "sarie-service/incomingTransactionEnquiry/getEventDetail/" },
        updateTransacionDetails: { api: "sarie-service/incomingTransactionEnquiry/updateTransactionDetail" },
        verifyIncomingTransactionDetails: { api: "sarie-service/incomingTransactionEnquiry/verify/" },
        getActualAccountDetail: { api: "sarie-service/interbankPay/getOrderingAccountDetail/" },
        returnIncomingTransactionDetails: { api: "sarie-service/incomingTransactionEnquiry/return/" },
        downloadIncomingEventsMessage: { api: "sarie-service/incomingTransactionEnquiry/downloadEventAndPsr" },
        completeIncomingTransactionDetails: { api: "sarie-service/incomingTransactionEnquiry/complete/" },
        incomingTransactionEnquiryDownload: { api: "sarie-service/incomingTransactionEnquiry/downloadData" },
        getServiceIds: { api: "sarie-service/incomingTransactionEnquiry/getServiceIdDropDown" },
        getProductId: { api: "sarie-service/incomingTransactionEnquiry/getProductIdDropDown" },

        //Incoming Exception Handling
        getTransactionAdditionalInfo: { api: "sarie-service/incomingTransactionEnquiry/getTransactionAdditionalInfo/" },

        //Channel Onboarding
        chaOnbSearchDataTableUrl: { api: "adapter-service/channelOnboarding/searchChannelOnboarding" },
        channelIdDropdown: { api: "adapter-service/channelOnboarding/channelIdDropdown" },
        productIdDropdownForChannelOnboarding: { api: "adapter-service/productsAndServices/getProductIds" },
        serviceIdDropdownForChannelOnboarding: { api: "adapter-service/productsAndServices/getServiceIds/" },
        createChannelOnboarding: { api: "adapter-service/channelOnboarding/chaOnbCreate" },
        getChannelOnboadingData: { api: "adapter-service/channelOnboarding/getUpdateDataById" },
        updateChannelOnboarding: { api: "adapter-service/channelOnboarding/chaOnbUpdate" },
        deleteChaOnb: { api: "adapter-service/channelOnboarding/delete" },
        verifyChannelOnboarding: { api: "adapter-service/channelOnboarding/verify" },
        rejectChannelOnboarding: { api: "adapter-service/channelOnboarding/reject" },
        getNotificationsChannelOnboarding: { api: "adapter-service/channelOnboarding/byNotificationId" },

        //Reconciliation
        reconciliationTable: { api: "sarie-service/recon/search" },
        reconciliationDetailTable: { api: "sarie-service/recondet/search" },
        downloadById: { api: "sarie-service/recon/downloadById" },

        //sama Liquidity Report Download
        SALIRETable:{ api: "8805/liquidity-service/samaLiquidityReport/search" },
        samaLiquidityReportDownloadById:{ api: "8805/liquidity-service/samaLiquidityReport/downloadById" },
        generateSamaLiquidityReport:{ api: "8805/liquidity-service/samaLiquidityReport/generateReport"},


        //Reconciliation Difference
        reconciliationDiffTable: { api: "sarie-service/reconciliationDifference/getList" },
        changeReconStatus: { api: "sarie-service/reconciliationDifference/getChangeReconStatus" },
        reconcilationGetAmount: { api: "sarie-service/reconciliationDifference/getPshAmount" },
        getReconTypeDropdown: { api: "sarie-service/reconciliationDifference/reconType" },
        getReconStatusDropdown: { api: "sarie-service/reconciliationDifference/reconStatus" },


        //
        beneficiaryInquiry: { api: "sarie-service/beneficiary/beneFiciaryLists" },
        getBenfBic: { api: "sarie-service/beneficiary/getBenBic" },
        getBicLists: { api: "sarie-service/beneficiary/modalBenefBicLists" },
        validateNickname: { api: "sarie-service/beneficiary/checkNickNameValid" },
        getSarieBic: { api: "sarie-service/beneficiary/getSarieBic" },
        getCharityBenNameList: { api: "sarie-service/beneficiary/getCharityBenName" },
        getPop: { api: "sarie-service/beneficiary/getPopDropDown/" },
        createBeneficiary: { api: "sarie-service/beneficiary/beneficiarySave" },
        createBeneficiaryValidation: { api: "sarie-service/beneficiary/beneficiarySave/createValidate" },
        getBeneficiary: { api: "sarie-service/beneficiary/getBeneficiary/" },
        updateBeneficiary: { api: "sarie-service/beneficiary/beneficiaryUpdate" },
        activateBen: { api: "sarie-service/beneficiary/activateBeneficiary" },
        deactivateBen: { api: "sarie-service/beneficiary/deactivateBen" },
        deleteBen: { api: "sarie-service/beneficiary/deleteBen" },
        getPayBankName: { api: "sarie-service/beneficiary/getPayBankName" },

        //BeneficiaryStandingInstruction
        benefiStandInsTable: { api: "sarie-service/benefiStandIns/search" },
        getBeneficiarySIList: { api: "sarie-service/benefiStandIns/getBeneficiaryDetails" },
        getAccountListForSI: { api: "sarie-service/benefiStandIns/debitAccountDropDown" },
        createstandingInstructionValidation: { api: "sarie-service/benefiStandIns/createValidate" },
        createstandingInstruction: { api: "sarie-service/benefiStandIns" },
        getstandingInstructionbyid: { api: "sarie-service/benefiStandIns/" },
        updatestandingInstruction: { api: "sarie-service/benefiStandIns" },
        verifystandingInstruction: { api: "sarie-service/benefiStandIns/verify" },
        rejectstandingInstruction: { api: "sarie-service/benefiStandIns/verifyReject" },
        deletestandingInstruction: { api: "sarie-service/benefiStandIns/reject" },

        // LiquidityManagementParameter
        liqdtyMangParam: { api: "8805/liquidity-service/liqdtyMangParam" },
        liqdtyMangParamTable: { api: "8805/liquidity-service/liqdtyMangParam/search" },
        getLmpServiceIds: { api: "8805/liquidity-service/liqdtyMangParam/getServiceIds" },
        getLmpData: { api: "8805/liquidity-service/liqdtyMangParam/getDataById" },
        verifyLiqdtyMangParam: { api: "8805/liquidity-service/liqdtyMangParam/verify" },
        deleteLiqdtyMangParam: { api: "8805/liquidity-service/liqdtyMangParam/delete" },
        //TSMMesssage
        getTsmMessageTable: { api: "sarie-service/tsmMessage/search" },
        createTSMMessage: { api: "sarie-service/tsmMessage" },
        getTSMMessage: { api: "sarie-service/tsmMessage/getTSMMessage/" },
        verifyTsmMessage: { api: "sarie-service/tsmMessage/verify" },
        deletetsmMessage: { api: "sarie-service/tsmMessage/delete" },
        getNotificationsOfTsmMessage: { api: "sarie-service/tsmMessage/byNotificationId?notificationId=" },
        getTsmMessageEventDetails: { api: "sarie-service/tsmMessage/getEventDetail/" },
        getTsmMessageAdditionalInfo: { api: "sarie-service/tsmMessage/getAdditionalInfo/" },

        //AlmSystem
        getAlmSystemTable: { api: "alm-system-service/almSystem/search" },
        createAlmSystem: { api: "alm-system-service/almSystem" },
        getAlmById: { api: "alm-system-service/almSystem/getAlmById" },
        updateAlmSystem: { api: "alm-system-service/almSystem/update" },
        verifyAlmSystem: { api: "alm-system-service/almSystem/verify" },
        deleteAlmSystem: { api: "alm-system-service/almSystem/delete" },
        getproductIdAlm: { api: "alm-system-service/almSystem/getProductIdDropDown" },
        getserviceIdAlm: { api: "alm-system-service/almSystem/getServiceIdDropDown" },
        getNotificationsAlmSys: { api: "alm-system-service/almSystem/byNotificationId?notificationId=" },

        //Activity
        //Activities
        getActivies: { api: "notification-service/activity/activityList/" },


        //SADAD Biller Data
        sadadBillerDataTableUrl: { api: "adapter-service/sadadBillerData/search" },
        getSadadBillerDataById: { api: "adapter-service/sadadBillerData/getSadadBillerDataById" },
        createSadadBillerData: { api: "adapter-service/sadadBillerData" },
        updateSadadBillerData: { api: "adapter-service/sadadBillerData" },
        verifySadadBillerData: { api: "adapter-service/sadadBillerData/verify/" },
        deleteSadadBillerData: { api: "adapter-service/sadadBillerData/delete/" },
        getNotificationsSadadBillerData: { api: "adapter-service/sadadBillerData/byNotificationId?notificationId=" },


        //IncomingRouting
        getIncomingRoutingTable: { api: "cross-border-service/incomingRouting/search" },
        getIncomingRouting: { api: "cross-border-service/incomingRouting/getIncomingById/" },
        getOrderBySubSqn: { api: "cross-border-service/incomingRouting/getOrderBySubSqn/" },
        getDepartmentDropDown: { api: "cross-border-service/incomingRouting/departmentDropDown" },
        getCategoryDropDown: { api: "cross-border-service/incomingRouting/catDropDown" },
        getSubCategoryDropDown: { api: "cross-border-service/incomingRouting/subCatDropDown" },

        getReRoute: { api: "cross-border-service/incomingRouting//Routing/RouteComments" },
        getAddNew: { api: "cross-border-service/incomingRouting/addNew" },
        getAddExisting: { api: "cross-border-service/incomingRouting/addExisting" },
        getComplete: { api: "cross-border-service/incomingRouting/statusComplete" },
        getApprove: { api: "cross-border-service/incomingRouting/statusApprove" },
        getDisApprove: { api: "cross-border-service/incomingRouting/statusDisApprove" },
        msgDetDowload: { api: "cross-border-service/incomingRouting/pdfDownload/" },

        //Incoming control messages
        getIncomingControlMessagesTable: { api: "sarie-service/incomingControlMessages/search" },
        getIncomingControlMessagesDetail: { api: "sarie-service/incomingControlMessages/getIncomingControlMessagesDetail/" },
        getIncomingControlMessagesMessageType: { api: "sarie-service/incomingControlMessages/getIncomingControlMessagesMessageType" },

        //Template Download
        getServiceDropDown: { api: "template-service/templateDownload/getServiceDropDown" },
        getScreenIdDropDown: { api: "template-service/templateDownload/getScreenIdDropDown" },
        getSavedDataTempDwn: { api: "template-service/templateDownload/getSavedData" },
        getFieldsTempDwn: { api: "template-service/templateDownload/getFieldValues" },
        templateDwnValidation: { api: "template-service/templateDownload/validate" },
        saveTemplateDwn: { api: "template-service/templateDownload/saveTemplate" },


        //Limit Enquiry
        getLimitEnquiryTable: { api: "adapter-service/limitEnquiry/getLimitEnquiry" },
        getLimEnqById: { api: "adapter-service/limitEnquiry/getById" },
        UpdateLimitEnquiry: { api: "adapter-service/limitEnquiry/UpdateLimitEnquiry" },
        VerifyLimitEnquiry: { api: "adapter-service/limitEnquiry/VerifyLimitEnquiry" },
        getVerifyLimitEnqById: { api: "adapter-service/limitEnquiry/getVerifyById" },
        getNotificationsOfLimitEnquiry: { api: "adapter-service/limitEnquiry/byNotificationId?notificationId=" },

        //SamaCollateral
        getSAMACollateralTable:{ api : "8805/liquidity-service/samaCollateral/search"},
        createSAMACollateralTable:{ api : "8805/liquidity-service/samaCollateral"},
        updateSAMACollateralTable:{ api : "8805/liquidity-service/samaCollateral/update"},
        getSAMACollateralById:{ api : "8805/liquidity-service/samaCollateral/getSamaCollateralById"},
        verifySAMACollateralTable:{ api : "8805/liquidity-service/samaCollateral/verify"},
        deleteSAMACollateralTable:{ api : "8805/liquidity-service/samaCollateral/delete"},
        getProductIds:{ api : "8805/liquidity-service/samaCollateral/getProductIds"},

    };

    /**
 Value of app confogurations
 */
    static readonly _app_config: Array<IAppConfiguration> = [
        {
            envName: "LOCAL",
            apiServices:
            {
                // remoteServiceBaseUrl: "http://localhost:8802/derayah-gateway-service/",
                // notificationRemoteServiceBaseUrl: "http://localhost:8820/derayah-gateway-service/",
                remoteServiceBaseUrl: "http://localhost:8802/",
                notificationRemoteServiceBaseUrl: "http://localhost:8820/",
            },
            version: "0.0.1"
        },
        {
            envName: "DEV",
            apiServices:
            {
                remoteServiceBaseUrl: "http://localhost:",
                notificationRemoteServiceBaseUrl: "http://localhost:8820/push-notification-service/",
            },
            version: "0.0.1"
        },
        {
            envName: "UAT",
            apiServices:
            {
                remoteServiceBaseUrl: "http://localhost:8802/",
                notificationRemoteServiceBaseUrl: "http://localhost:8820/",
            },
            version: "0.0.1"
        },
        {
            envName: "STAG",
            apiServices:
            {
                // remoteServiceBaseUrl: "https://193.122.75.143/gateway-service/",
                remoteServiceBaseUrl: "https://193.122.75.143/",
                notificationRemoteServiceBaseUrl: "http://localhost:8820/",
            },
            version: "0.0.1"
        },
        {
            envName: "PROD",
            apiServices:
            {
                // remoteServiceBaseUrl: "https://172.16.14.76/gateway-service/",
                // notificationRemoteServiceBaseUrl: "https://172.16.14.76/push-notification-service/",
                // remoteServiceBaseUrl: "http://202.88.237.252:8802/derayah-gateway-service/",
                // notificationRemoteServiceBaseUrl: "http://202.88.237.252:8820/derayah-push-notification-service/",
                // remoteServiceBaseUrl: window["env"]["remoteServiceBaseUrl"] || "http://193.122.76.26/gateway-service/",
                remoteServiceBaseUrl: window["env"]["remoteServiceBaseUrl"] || "http://193.122.76.26/",
                notificationRemoteServiceBaseUrl: window["env"]["notificationRemoteServiceBaseUrl"] || "http://193.122.76.26/push-notification-service/",

            },
            version: "0.0.1"
        }
    ];

    //  Value of the cache keys

    static readonly _cache_key_value = {
        appAuthTokenName: 'app_auth_token',
        activeLanguageInfo: 'active_lang_info',
        activeCurriencies: 'active_currencies',
        loggedInUser: 'logged_in_user_info'
    };

}
