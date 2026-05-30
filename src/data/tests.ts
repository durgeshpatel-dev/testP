export type QuestionType = 'mcq' | 'msq';

export interface Question {
  id: string;
  type: QuestionType;
  text: string;
  options: string[];
  correctAnswers: number[];
}

export interface TestData {
  id: string;
  title: string;
  description?: string;
  questions: Question[];
}

export const tests: TestData[] = [
  {
    "id": "questionsu13",
    "title": "questions_U1 (3).pdf",
    "questions": [
      {
        "id": "q1",
        "type": "msq",
        "text": "Which of the following are steps in the generalized process for working with events? (Select 3)",
        "options": [
          "Respond to the event (e.g., via Email Notification or Script Action)",
          "Delete the event from the event log queue once completed",
          "Register the event in the Event Registry (sysevent_register)",
          "Generate the event (e.g., using gs.eventQueue() in a Business Rule or Workflow)",
          "Broadcast the event via a client-side UI script"
        ],
        "correctAnswers": [
          0,
          2,
          3
        ]
      },
      {
        "id": "q2",
        "type": "mcq",
        "text": "Application files in a ServiceNow application are:",
        "options": [
          "Physical .js or .xml file extensions stored locally on your desktop operating system",
          "Configuration records that define the application's logic, user interface, and data structure (e.g., Business Rules, Access Controls, Tables)",
          "Data rows added by users when using the application",
          "Attached documents and images uploaded to the platform storage drive"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q3",
        "type": "mcq",
        "text": "Which objects can be used in Inbound Action scripts?",
        "options": [
          "current, email, logger, event",
          "g_form, g_user, current, email",
          "producer, current, email, gs",
          "current, previous, email, g_scratchpad"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q4",
        "type": "mcq",
        "text": "Which one of the following is true for a table with the \"Allow configuration\" Application Access option selected?",
        "options": [
          "Out-of-scope applications can modify or delete the table's database schema columns",
          "Out-of-scope applications can create configuration records (such as Business Rules or Client Scripts) for this table",
          "The table becomes entirely public and bypasses all existing Access Control Lists (ACLs)",
          "Developers in other scopes can delete any record inside the table directly"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q5",
        "type": "mcq",
        "text": "Which one of the following is NOT a GlideUser (g_user) method?",
        "options": [
          "g_user.hasRole()",
          "g_user.getFullName()",
          "g_user.getUserByID()",
          "g_user.getClientData()"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q6",
        "type": "mcq",
        "text": "The getCurrentDomainID() method is part of which scoped class?",
        "options": [
          "Scoped GlideUser",
          "Session (accessed via gs.getSession())",
          "Scoped GlideRecord",
          "Scoped GlideSystem"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q7",
        "type": "msq",
        "text": "Which of the following is NOT a type of authentication used by REST APIs? (Select 2)",
        "options": [
          "Basic Authentication",
          "Multi-Factor Authentication (MFA)",
          "OAuth 2.0",
          "Mutual TLS (as direct payload authentication)"
        ],
        "correctAnswers": [
          1,
          3
        ]
      },
      {
        "id": "q8",
        "type": "mcq",
        "text": "What are the 2 core base tables from which all other tables are extended in ServiceNow?",
        "options": [
          "sys_user and sys_metadata",
          "incident and change_request",
          "task and cmdb",
          "configuration_item and sys_audit"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q9",
        "type": "mcq",
        "text": "Which of the following statements is true for managing applications purchased from the Store?",
        "options": [
          "They must be manually exported to a local machine XML file and manually loaded into every target instance",
          "They can be installed, updated, and uninstalled directly from the standard ServiceNow instance interface without using update sets",
          "They require custom database schema scripts to execute before activation",
          "They can only be customized inside the Global application scope"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q10",
        "type": "mcq",
        "text": "Which of the following is NOT a type of annotation?",
        "options": [
          "Info Box Blue",
          "Section Details",
          "Text Script",
          "Line Separator"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q11",
        "type": "mcq",
        "text": "In a business rule which of the following returns the sys_id of the current logged in user?",
        "options": [
          "g_user.getUserID()",
          "gs.getUserID()",
          "current.opened_by.toString()",
          "gs.getUserName()"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q12",
        "type": "mcq",
        "text": "Which of the following is NOT supported by Flow Designer?",
        "options": [
          "Calling a REST integration step to exchange remote data",
          "Executing custom Javascript logic blocks within a script step",
          "Running Client Scripts or native UI alterations directly",
          "Triggering structural updates on table records based on schedules"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q13",
        "type": "mcq",
        "text": "Which of the following statements must evaluate to true to grant a user access to application table\u2019s record?",
        "options": [
          "Just a OR b OR c",
          "Only statement d",
          "Statements a, b, and c must all simultaneously evaluate to true within the specific Access Control record",
          "Statement c only, regardless of script returns"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q14",
        "type": "msq",
        "text": "Identify the way(s) an application can respond to an Event generated by the gs.eventQueue() method. (Select 2)",
        "options": [
          "UI Policies",
          "Email Notifications",
          "Script Actions",
          "Client Scripts"
        ],
        "correctAnswers": [
          1,
          2
        ]
      },
      {
        "id": "q15",
        "type": "mcq",
        "text": "Which roles grant access to source control repository operations such as importing applications from source control, or linking an application to source control?",
        "options": [
          "git_developer",
          "admin or source_control_admin",
          "delegated_developer without any sub-allocations",
          "personal_developer_admin"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q16",
        "type": "mcq",
        "text": "From the list below, identify one reason an application might NOT be a good fit with ServiceNow.",
        "options": [
          "The application needs multi-departmental approval routing states",
          "The application requires high-frequency, millisecond-level real-time transactional processing (or massive raw file stream handling)",
          "The application tracks asset inventories using relational tables",
          "The application needs to generate scheduled email notifications to users"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q17",
        "type": "mcq",
        "text": "Which of the following can be used to place a report on a Homepage?",
        "options": [
          "UI Page Macro",
          "Form Annotation Frame",
          "Widgets / Gauge",
          "UI Action link mapping"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q18",
        "type": "mcq",
        "text": "Which role is required to access Guided Application Creator?",
        "options": [
          "sn_gac.app_creator or admin",
          "studio_developer",
          "global_script_writer",
          "canvas_user"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q19",
        "type": "mcq",
        "text": "You are writing an Async Business Rule for a table in a different scope than the Business Rule record. Which one of the following database operations CANNOT be part of the Async Business Rule's configuration?",
        "options": [
          "Read operations",
          "Update operations",
          "Delete operations (if restricted by target Application Access settings)",
          "Insert operations"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q20",
        "type": "msq",
        "text": "How can a developer extract data from the response body after calling a REST web service? (Select 2)",
        "options": [
          "JSON.parse(responseBody)",
          "g_form.getReference()",
          "XML Document parsing APIs (like XMLDocument2)",
          "current.getValue('payload')"
        ],
        "correctAnswers": [
          0,
          2
        ]
      },
      {
        "id": "q21",
        "type": "mcq",
        "text": "Which method is used to retrieve system property?",
        "options": [
          "g_form.getProperty()",
          "gs.getProperty()",
          "current.sys_properties.get()",
          "g_user.getSystemProperty()"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q22",
        "type": "mcq",
        "text": "Which method is used in emulating mobile for testing?",
        "options": [
          "Toggling the workspace layout switcher configuration control",
          "Appending $m.do or using the built-in Mobile App Builder / Mobile Emulation tools",
          "Changing user preferences to display small text layouts",
          "Running the Automated Test Framework (ATF) global UI engine script"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q23",
        "type": "msq",
        "text": "What are the UX (user experience) options available in Guided Application Creator? (Select 2)",
        "options": [
          "Next Experience Workspace",
          "Mobile App Interface",
          "Service Portal",
          "Classic Native Management Console"
        ],
        "correctAnswers": [
          0,
          2
        ]
      },
      {
        "id": "q24",
        "type": "mcq",
        "text": "While debugging security rules, what does the blue color code indicate?",
        "options": [
          "The rule evaluated to true and access was safely granted",
          "The rule evaluated to false and access was explicitly blocked",
          "The rule was skipped or read from cache (evaluation wasn't required)",
          "The rule script contained syntax execution errors"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q25",
        "type": "mcq",
        "text": "What is the name of the guided application creator plugin?",
        "options": [
          "com.snc.apps_wizard",
          "com.glide.sn-guided-app-creator",
          "sn_gac_platform_core",
          "com.servicenow.studio_creator"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q26",
        "type": "mcq",
        "text": "Which protects applications by identifying and restricting access to application files and data?",
        "options": [
          "Form Layout Configuration Engine",
          "Application Access Settings (and Scope isolation)",
          "User Criteria mappings",
          "Data Dictionary overrides"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q27",
        "type": "mcq",
        "text": "In Form Designer, when you edit the label of a field on a child table, the label is updated on?",
        "options": [
          "The parent table only, propagating downward",
          "The child table only (creating an inherited label override)",
          "Every extended table branching off the shared root dictionary",
          "No changes persist unless modified through the global dictionary row"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q28",
        "type": "mcq",
        "text": "When creating an application via Guided Application Creator, which of the following is NOT a user experience options?",
        "options": [
          "Workspace",
          "Portal",
          "Management Console",
          "Mobile"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q29",
        "type": "mcq",
        "text": "When debugging a script a developer can log breakpoints or conditional log points to log messages to the console at specific lines, and remove log points when they are done debugging them. Which system property must be set to true to enable log points?",
        "options": [
          "com.glide.index_suggestion.debug",
          "glide.debug.log_point",
          "glide.ui.js_can_debug",
          "glide.debugger.log.ui"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q30",
        "type": "mcq",
        "text": "If the Create module field is selected when creating a table, what is the new module\u2019s default behavior?",
        "options": [
          "Display an empty homepage for the application",
          "Display a list of all records from the table",
          "Open an empty form so new records can be created",
          "Open a link to a wiki article with instructions on how to customize the behavior of the new module"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q31",
        "type": "mcq",
        "text": "How many applications menus can an application have?",
        "options": [
          "As many as the application design requires",
          "3, one for an application\u2019s user modules, one for an application\u2019s administrator modules, and one for the ServiceNow administrator\u2019s modules",
          "2, one for an application\u2019s user modules and one for an application\u2019s administrator modules",
          "1, which is used for all application modules"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q32",
        "type": "mcq",
        "text": "The source control operation used to store local changes on an instance for later application is called a(n):",
        "options": [
          "Update set",
          "Stash",
          "Tag",
          "Branch"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q33",
        "type": "mcq",
        "text": "A scoped application containing Flow Designer content dedicated to a particular application is called a(n):",
        "options": [
          "Flow",
          "Spoke",
          "Bundle",
          "Action"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q34",
        "type": "mcq",
        "text": "When creating new application files in a scoped application, cross scope access is turned on by default in which of the following?",
        "options": [
          "Workflow",
          "REST messages",
          "Script Include",
          "Table"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q35",
        "type": "mcq",
        "text": "Which one of the following is part of the client-side scripting API?",
        "options": [
          "GlideSystem object (gs)",
          "workflow.scratchpad",
          "GlideUser object (g_user)",
          "current and previous objects"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q36",
        "type": "mcq",
        "text": "Which one of the following client-side scripts apply to Record Producers?",
        "options": [
          "UI Scripts and UI Actions",
          "Client Scripts and UI Policies",
          "UI Scripts and Record Producer Scripts",
          "Catalog Client Scripts and Catalog UI Policies"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q37",
        "type": "mcq",
        "text": "What are some of the considerations to document as part of the business process?",
        "options": [
          "Business problem, users/stakeholders, available licenses, and database capacity",
          "Business problem, data input/output, users/stakeholders, and database capacity",
          "Business problem, data input/output, users/stakeholders, and process steps",
          "Business problem, data input/output, project schedule, and process steps"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q38",
        "type": "mcq",
        "text": "Which of the following methods prints a message on a blue background to the top of the current form by default?",
        "options": [
          "g_form.showFieldMsg()",
          "g_form.addInfoMsg()",
          "g_form.addInfoMessage()",
          "g_form.showFieldMessage()"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q39",
        "type": "msq",
        "text": "Which of the following features are available to Global applications? (Select 3)",
        "options": [
          "Source Control",
          "Delegated Development",
          "Flow Designer",
          "Automated Test Framework"
        ],
        "correctAnswers": [
          0,
          2,
          3
        ]
      },
      {
        "id": "q40",
        "type": "mcq",
        "text": "How should Application Access be configured to prevent all other private application scopes from creating configuration records on an application\u2019s data tables?",
        "options": [
          "You must create Access Controls to prevent all other application scopes from creating configuration records on an application\u2019s data tables rather than using Application Access",
          "Set the Accessible from field value to All application scopes and de-select the Can create option",
          "Set the Accessible from field value to This application scope only and de-select the Allow access to this table via web services option",
          "Set the Accessible from field value to This application scope only"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q41",
        "type": "mcq",
        "text": "Application developers configure ServiceNow using industry standard JavaScript to\u2026",
        "options": [
          "Configure the outgoing email display name",
          "Extend and add functionality",
          "Enable the right-click to edit the context menus on applications in the navigator",
          "Customize the organization\u2019s company logo and banner text"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q42",
        "type": "mcq",
        "text": "Which one of the following is the fastest way to create and configure a Record Producer?",
        "options": [
          "Create a Catalog Category, open the category, and select the Add New Record Producer button",
          "Open the table\u2019s form, right-click on the form header, and select the Create Record Producer menu item",
          "Use the Record Producer module then add and configure all variables manually",
          "Open the table in the Table records and select the Add to Service Catalog Related Link"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q43",
        "type": "mcq",
        "text": "Which of the following objects does a Display Business Rule NOT have access to?",
        "options": [
          "g_scratchpad",
          "current",
          "GlideSystem",
          "previous"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q44",
        "type": "msq",
        "text": "Which objects can be used in Inbound Action scripts? (choose 3)",
        "options": [
          "email",
          "producer",
          "event",
          "current",
          "previous"
        ],
        "correctAnswers": [
          0,
          2,
          3
        ]
      },
      {
        "id": "q45",
        "type": "mcq",
        "text": "One of the uses of the ServiceNow REST API Explorer is:",
        "options": [
          "Practice using REST to interact with public data providers",
          "Create sample code for sending REST requests to ServiceNow",
          "Convert SOAP Message functions to REST methods",
          "Find resources on the web for learning about REST"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q46",
        "type": "mcq",
        "text": "Which one of the following is true for GlideUser (g_user) methods?",
        "options": [
          "Can be used in Business Rules only",
          "Can be used in Client Scripts, UI Policies, and UI Actions",
          "Can be used in Business Rules, and Scripts Includes",
          "Can be used in Client Scripts and UI Policies only"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q47",
        "type": "mcq",
        "text": "Which source control operation is available from BOTH Studio and the Git Repository?",
        "options": [
          "Create Branch",
          "Stash Local Changes",
          "Commit Changes",
          "Switch Branch"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q48",
        "type": "mcq",
        "text": "Which one of the following is NOT a method used for logging messages in a server-side script for a privately-scoped application?",
        "options": [
          "gs.error()",
          "gs.warn()",
          "gs.log()",
          "gs.debug()"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q49",
        "type": "mcq",
        "text": "When configuring a REST Message, the Endpoint is:",
        "options": [
          "The response from the provider indicating there is no data to send back",
          "The URI of the data to be accessed, queried, or modified",
          "Information about the format of the returned data",
          "The commands to the REST script to stop execution"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q50",
        "type": "mcq",
        "text": "Which one of the following is a server-side method that returns true if the currently logged in user has the admin role?",
        "options": [
          "gs.hasRoleExactly('admin')",
          "gs.hasRole('admin')",
          "g_form.hasRole('admin')",
          "g_form.hasRoleExactly('admin')"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q51",
        "type": "mcq",
        "text": "Which of the following methods are useful in Access Control scripts?",
        "options": [
          "gs.hasRole() and current.isNew()",
          "g_user.hasRole() and current.isNewRecord()",
          "g_user.hasRole() and current.isNew()",
          "gs.hasRole() and current.isNewRecord()"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q52",
        "type": "mcq",
        "text": "Which one of the following is NOT required to link a ServiceNow application to a Git repository?",
        "options": [
          "Application name",
          "Password",
          "URL",
          "Username"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q53",
        "type": "mcq",
        "text": "Which one of the following is true for a Script Include with a Protection Policy value of Protected?",
        "options": [
          "The Protection Policy is applied only if the application is downloaded from the ServiceNow App Store",
          "Any user with the protected_edit role can see and edit the Script Include",
          "The Protection Policy is applied only if the glide.app.apply_protection system property value is true",
          "The Protection policy option can only be enabled by a user with the admin role"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q54",
        "type": "mcq",
        "text": "Which one of the following is true regarding Application Scope?",
        "options": [
          "Any developer can edit any application",
          "Developers can choose the prefix for a scope\u2019s namespace",
          "All applications are automatically part of the Global scope",
          "Applications downloaded from 3rd party ServiceNow application developers cannot have naming conflicts"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q55",
        "type": "mcq",
        "text": "What is the result of executing the below code? \"JavaScript var kids = new GlideRecord('sc_task'); kids.query(); gs.addInfoMessage(\"This is requested item number: \" + current.number); gs.print(\"This is the requested item number: \" + current.number); while (kids.next()) { var parents = new GlideRecord('task'); parents.addQuery('sys_id', kids.sys_id); parents.query(); while (parents.next()) { gs.addInfoMessage(\"These are the work notes: \" + parents.work_notes); gs.print(\"These are the work notes: \" + parents.work_notes); } }\"",
        "options": [
          "The script below queries the extended table (sc_task) for the current sys_id and prints out the work notes field.",
          "The script below queries the extended table (sc_task) for the current sys_id and then queries the parent table (task) for records with the matching sys_id, and then prints out the work notes field.",
          "The script below queries the extended table (sc_task) for the current sys_id and then queries the parent table (task) for records with the matching task id, and then prints out the work notes field."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q56",
        "type": "msq",
        "text": "Which of the following are configured in an Email Notification? (Select 3)",
        "options": [
          "What content will be in the notification",
          "Who will receive the notification",
          "How to send the notification",
          "When to send the notification"
        ],
        "correctAnswers": [
          0,
          1,
          3
        ]
      },
      {
        "id": "q57",
        "type": "mcq",
        "text": "Which one of the following is NOT a UI Action type?",
        "options": [
          "List banner button",
          "Form choice",
          "List choice",
          "Form button"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q58",
        "type": "mcq",
        "text": "Which one of the following is a list of Link types?",
        "options": [
          "Assessment, List of Records, Separator, Timeline Page",
          "List of Records, Separator, Catalog Type, Roles",
          "List of Records, Content Page, Order, URL (from arguments)",
          "Assessment, List of Records, Content Page, Roles"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q59",
        "type": "mcq",
        "text": "Which of the following statements does NOT apply when extending an existing table?",
        "options": [
          "The new table inherits all of the fields from the parent table.",
          "The new table inherits all of the Access Control Lists (ACLs) from the parent table.",
          "The parent table's fields can be deleted from the child table if they are not needed.",
          "Scripts and business rules running on the parent table automatically apply to the child table."
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q60",
        "type": "msq",
        "text": "What are some of the benefits of extending an existing table such as the Task table when creating a new application? (Select 3)",
        "options": [
          "You inherit built-in platform capabilities like approval routines, assignments, and activity streams.",
          "It automatically bypasses all scoped application isolation safety walls.",
          "You save development time by repurposing existing relational database fields.",
          "The new table automatically inherits standard platform logic and tracking analytics configured for tasks.",
          "It eliminates the requirement to write any Access Control Lists (ACLs) for the application."
        ],
        "correctAnswers": [
          0,
          2,
          3
        ]
      },
      {
        "id": "q61",
        "type": "mcq",
        "text": "How do I make my accept solution widget conditional on page load in Service Portal?",
        "options": [
          "Enclose the layout HTML container inside an ng-if directive mapped to a server-evaluated property check.",
          "Call g_form.setVisible() within a standard Catalog UI Policy.",
          "Configure a backend UI Action to hide the browser viewport element frame.",
          "Use a Display Business Rule to clear out the target field scratchpad before rendering."
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q62",
        "type": "msq",
        "text": "Which of the following statements is true for the Form Designer? (Select 3)",
        "options": [
          "To add an existing field to the form layout, drag the field from the Fields tab to the desired destination on the form.",
          "To remove a field from the form layout, hover over the field to enable the Action buttons, and select the Delete (X) button.",
          "To add a section to the form layout, drag it from the Field Types tab to the desired destination on the form.",
          "To create a new field on a form\u2019s table, drag the appropriate data type from the Field Types tab to the form and then configure the new field."
        ],
        "correctAnswers": [
          0,
          1,
          3
        ]
      },
      {
        "id": "q63",
        "type": "mcq",
        "text": "When configuring a module, what does the Override application menu roles configuration option do?",
        "options": [
          "It allows users with the module's specified roles to access the module even if they do not possess the overall Application Menu's required roles.",
          "It completely wipes out all system administration roles across the entire scoped app layout.",
          "It forces the application menu to inherit the target module's access restrictions globally.",
          "It allows end-users to change their own role settings straight from the application navigator view."
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q64",
        "type": "msq",
        "text": "Which of the following are true for reports in ServiceNow? (Select 3)",
        "options": [
          "Reports can be explicitly shared with specific Users, Groups, or Roles.",
          "Any user can delete global reports built by system administrators.",
          "Reports can be displayed on interactive homepages and responsive dashboards using widgets.",
          "Reports can be configured to automatically run and email their outputs on a recurring schedule.",
          "Script Includes are required to generate a simple bar chart visualization."
        ],
        "correctAnswers": [
          0,
          2,
          3
        ]
      }
    ]
  },
  {
    "id": "questionsu22",
    "title": "questions_U2 (2).pdf",
    "questions": [
      {
        "id": "q1",
        "type": "mcq",
        "text": "When ServiceNow receives an inbound email it attempts to match the sender to a user record. Which one of the following is NOT true?",
        "options": [
          "If a match is found, the user is impersonated for the execution of the Inbound Actions",
          "If no match is found the email is sent to the Inbox Junk folder",
          "If automatic user creation is disabled, the Guest user is impersonated",
          "Inbound Action scripts can reference the user using methods such as gs.getUserName()"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q2",
        "type": "mcq",
        "text": "Which of the following CANNOT be debugged using the Field Watcher?",
        "options": [
          "Access Controls",
          "Script Includes",
          "Business Rules",
          "Client Scripts"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q3",
        "type": "mcq",
        "text": "Which of the following statements is true for managing applications purchased from the Store?",
        "options": [
          "Customizations cannot revert back to the base system application.",
          "Applications that belong to other organizations can be customized.",
          "There are separate entitlements for application-customizations.",
          "Applications that belong to other organizations can be changed."
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q4",
        "type": "mcq",
        "text": "Which of the below is the best practice for adding instructions to a form?",
        "options": [
          "Context menu or UI Action",
          "Related links to wiki pages",
          "Form Annotations",
          "Populated read only field"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q5",
        "type": "msq",
        "text": "What does the code search feature do in the studio? (Select 3)",
        "options": [
          "Search from a list of applications",
          "Searching in your application",
          "Searching in all applications",
          "Searching in a business rule"
        ],
        "correctAnswers": [
          1,
          2,
          3
        ]
      },
      {
        "id": "q6",
        "type": "mcq",
        "text": "What debugging method you use in the server side scripting in a scoped application?",
        "options": [
          "gs.log()",
          "gs.debuglog()",
          "gs.addInfoMessage()",
          "gs.info()"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q7",
        "type": "mcq",
        "text": "Which of the following pops out a special field messages?",
        "options": [
          "g_form.showFieldMsg()",
          "g_form.addFieldMessage()",
          "g_form.showFieldMessage()",
          "g_form.addErrorMessage()",
          "g_form.addInfoMessage()"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q8",
        "type": "mcq",
        "text": "Which Script Debugger feature helps filter debugging searches to quickly narrow down script problems?",
        "options": [
          "Script Tracer",
          "Script Search",
          "Script Filter",
          "Session Tracer"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q9",
        "type": "mcq",
        "text": "Which of the following actions is not supported by Studio?",
        "options": [
          "Download only the required session logs.",
          "Enable context menu options to modify data",
          "Integrate with source control",
          "Format code indentation with JS Beautify"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q10",
        "type": "mcq",
        "text": "Which module creates a user for an Automated Test Framework?",
        "options": [
          "User Creation",
          "Create Role",
          "Create a User",
          "Create Group"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q11",
        "type": "mcq",
        "text": "Which of the following modules enables security rule debugging?",
        "options": [
          "System Security > Session Debug > Debug Security Rules",
          "System Diagnostics > Debugging > Debug Security Rules",
          "System Security > Debugging > Debug Security Rules",
          "Access Control > Debugging > Debug Security Rule",
          "System Diagnostics > Session Debug > Debug Security Rules"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q12",
        "type": "mcq",
        "text": "Which of the following scripts do not always run on the server side?",
        "options": [
          "Business Rule",
          "UI Action",
          "Script Includes",
          "Script Action"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q13",
        "type": "mcq",
        "text": "When managing global application files, you can NOT:",
        "options": [
          "Move an application file between global applications",
          "Move application files into or out of scoped application",
          "Add files from global scope to a global application",
          "Remove files from a global application"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q14",
        "type": "mcq",
        "text": "Which of the following would not be a good fit for an application to run on the ServiceNow instance?",
        "options": [
          "Virtual Reality Gaming application",
          "Facilities Management application",
          "Billing & Cost Management application",
          "A meeting room scheduling application"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q15",
        "type": "mcq",
        "text": "In Form Designer, when you edit the label of a field on a child table, the label is updated on?",
        "options": [
          "Child table",
          "Base table",
          "All tables",
          "Parent table"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q16",
        "type": "mcq",
        "text": "An application has a table named MyTable with the following three fields: field1, field2, field3. Table.none is set for READ for the Admin and Itil roles. Table.field3 is set for the READ by the Admin role only. What will the Itil role be able to read?",
        "options": [
          "field2, field3",
          "field1, field2, field3",
          "field1, field2",
          "field1, field3"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q17",
        "type": "mcq",
        "text": "Which protects applications by identifying and restricting access to application files and data?",
        "options": [
          "ACLs",
          "Roles",
          "Application Scope"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q18",
        "type": "mcq",
        "text": "What is the name of the guided application creator plugin?",
        "options": [
          "com.glide.sn-guided-app-creator",
          "com.glide.sn-guided-creator-app",
          "glide.sn-guided-app-creator",
          "com.glide.guided-app-creator"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q19",
        "type": "mcq",
        "text": "Which of the following is NOT report type in ServiceNow reports?",
        "options": [
          "Trend",
          "List",
          "Line",
          "Chart"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q20",
        "type": "mcq",
        "text": "Which one of the following best describes what a flow is?",
        "options": [
          "A sequence of actions to automate processes on the platform",
          "A sequence of activities to automate processes on the platform",
          "A sequence of steps to automate processes on the platform",
          "A script that defines the steps to automate processes on the platform"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q21",
        "type": "mcq",
        "text": "If the Create module field is selected when creating a table, what is the new module's default behavior?",
        "options": [
          "Open an empty form so new record can be created",
          "Display a list of all records from the table",
          "Open a link to wiki article with instructions on how to customize the behavior of the new module",
          "Display an empty homepage for the application"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q22",
        "type": "msq",
        "text": "What are the core activities of a Workflow? (Select 7)",
        "options": [
          "Notifications",
          "Service Catalog",
          "Utilities",
          "Conditions",
          "Approvals"
        ],
        "correctAnswers": [
          0,
          1,
          2,
          3,
          4
        ]
      },
      {
        "id": "q23",
        "type": "mcq",
        "text": "When debugging a script a developer can log breakpoints or conditional log points to log messages to the console at specific lines, and remove log points when they are done debugging them. Which system property must be set to true to enable log points?",
        "options": [
          "glide.debug.log_point",
          "glide.ui.js_can_debug",
          "com.glide.index_suggestion.debug",
          "glide.debugger.log.ui"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q24",
        "type": "mcq",
        "text": "As it relates ServiceNow reporting, which of the following statements describes what a metric can do?",
        "options": [
          "A metric is a report gauge used on homepages to display real-time data",
          "A metric is a time measurement used to report the effectiveness of workflows and SLAs",
          "A metric is used to measure and evaluate the effectiveness of IT service management processes",
          "A metric is a comparative measurement used to report the effectiveness of workflows and SLAs"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q25",
        "type": "mcq",
        "text": "Which of the following can be used to place a report on a Homepage?",
        "options": [
          "Catalog",
          "Gadget",
          "Gauge",
          "Tag"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q26",
        "type": "msq",
        "text": "Identify the way(s) an application can respond to an Event: (Select 2)",
        "options": [
          "Scheduled Job",
          "Script Action",
          "Email Notification",
          "UI Policy"
        ],
        "correctAnswers": [
          1,
          2
        ]
      },
      {
        "id": "q27",
        "type": "msq",
        "text": "Which of the following are steps in the generalized process for working with events? (Select 3)",
        "options": [
          "Generate the event",
          "Add an event to the Event Registry",
          "Respond to the event",
          "Write a Business Rule",
          "Create a Scheduled Script Execution"
        ],
        "correctAnswers": [
          0,
          1,
          2
        ]
      },
      {
        "id": "q28",
        "type": "mcq",
        "text": "What is the main purpose of Integration Hub in ServiceNow?",
        "options": [
          "Activity in workflow designer to integrate 3rd party applications",
          "Enables execution of third-party APIs as part of a flow when a specific event occurs in ServiceNow",
          "Custom application from ServiceNow store used for importing data into ServiceNow"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q29",
        "type": "mcq",
        "text": "Which of the following is NOT an example of when an application might use a Scheduled Script Execution (Scheduled Job)?",
        "options": [
          "The application needs to query the database every day to look for unassigned records",
          "The application needs to run a client-side script at the same time every day",
          "The application needs to send weekly email remainders",
          "The application needs to run a clean up script on the last day of every month"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q30",
        "type": "mcq",
        "text": "Which of the following objects does a BEFORE business rule have access to?",
        "options": [
          "GlideRecord",
          "All the above",
          "previous",
          "current"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q31",
        "type": "mcq",
        "text": "When ServiceNow receives an inbound email it attempts to match the sender to a user record. Which one of the following is NOT true?",
        "options": [
          "If a match is found, the user is impersonated for the execution of the Inbound Actions",
          "If no match is found the email is sent to the Inbox Junk folder",
          "If automatic user creation is disabled, the Guest user is impersonated",
          "Inbound Action scripts can reference the user using methods such as gs.getUserName()"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q32",
        "type": "mcq",
        "text": "Which API provides methods to translate text into multiple languages in real life?",
        "options": [
          "Dynamic Result Answer",
          "Genius Result Answer",
          "Dynamic Translation",
          "Genius Translation"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q33",
        "type": "mcq",
        "text": "Which utility is used to determine if field names in an Import Set match the field names on the target table when importing data into ServiceNow?",
        "options": [
          "Business Service Management Map",
          "Transform Maps",
          "Auto Map Matching Fields",
          "CI Relationship Builder"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q34",
        "type": "mcq",
        "text": "Which of the following API methods are used when working with datetime in a privately scoped application?",
        "options": [
          "gs.nowDateTime()",
          "GlideSystem",
          "GlideRecord",
          "GlideDateTime"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q35",
        "type": "mcq",
        "text": "Which method is used in emulating mobile for testing?",
        "options": [
          "$m.do",
          "$t.do",
          "$mobile.do",
          "$tablet.do"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q36",
        "type": "mcq",
        "text": "What is true about homepages on mobile?",
        "options": [
          "Same as desktop homepages with the delete option",
          "Same as desktop homepages in every way",
          "Same as desktop homepages without the delete option",
          "There are no homepages on mobile"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q37",
        "type": "mcq",
        "text": "While debugging security rules, what does the blue color code indicate?",
        "options": [
          "Failed",
          "Access granted",
          "Passed",
          "Access denied",
          "Indicates the ACL is already in the cache and does not need to be re-evaluated"
        ],
        "correctAnswers": [
          4
        ]
      },
      {
        "id": "q38",
        "type": "msq",
        "text": "Which of the following is NOT a type of authentication used by REST APIs? (Select 2)",
        "options": [
          "OAuth 2.0",
          "Mutual authentication using protocol profiles",
          "CIM",
          "Basic Auth",
          "JDBC"
        ],
        "correctAnswers": [
          2,
          4
        ]
      },
      {
        "id": "q39",
        "type": "mcq",
        "text": "What are the 2 core base tables from which all other tables are extended in ServiceNow?",
        "options": [
          "task and cmdb_model",
          "incident and cmdb_ci",
          "task and cmdb_ci",
          "incident and cmdb_rel_ci"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q40",
        "type": "msq",
        "text": "Which of the following statements must evaluate to true to grant a user access to application table's record? (Select 3)",
        "options": [
          "Conditions configured in the access controls must evaluate to true",
          "Scripts configured in the access control must evaluate to true",
          "The user has one of the roles specified in the required roles related list",
          "Other matching access controls for the records evaluate to true",
          "The user must be granted access through a business rule."
        ],
        "correctAnswers": [
          0,
          1,
          2
        ]
      },
      {
        "id": "q41",
        "type": "msq",
        "text": "Which of the following are NOT methods from the GlideRecord API? (Select 2)",
        "options": [
          "addOrQuery()",
          "addQuery()",
          "query()",
          "addEncodedQuery()",
          "addAndQuery()"
        ],
        "correctAnswers": [
          0,
          4
        ]
      },
      {
        "id": "q42",
        "type": "msq",
        "text": "Which of the following variables are NOT available in all Business Rules? (Select 2)",
        "options": [
          "current",
          "previous",
          "GlideSystem",
          "g_scratchpad"
        ],
        "correctAnswers": [
          1,
          3
        ]
      },
      {
        "id": "q43",
        "type": "mcq",
        "text": "What is not true about email notifications?",
        "options": [
          "When",
          "How",
          "Who",
          "What"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q44",
        "type": "mcq",
        "text": "You are writing an Async Business Rule for a table in a different scope than the Business Rule record. Which one of the following database operations CANNOT be part of the Async Business Rule's configuration?",
        "options": [
          "Update",
          "Insert",
          "Query",
          "Delete"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q45",
        "type": "mcq",
        "text": "Application files in a ServiceNow application are:",
        "options": [
          "An xml export of the applications table records",
          "XML exports of an application export set",
          "csv files containing data imported into an application",
          "Artifacts comprising the ServiceNow application"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q46",
        "type": "mcq",
        "text": "How is access to Application menus and modules controlled?",
        "options": [
          "Access controls",
          "Client Scripts",
          "Roles",
          "Application Rules"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q47",
        "type": "msq",
        "text": "When creating an application via Guided Application Creator, which of the following is NOT a user experience options? (Select 2)",
        "options": [
          "Workplace",
          "Classic",
          "Portal",
          "Mobile"
        ],
        "correctAnswers": [
          0,
          2
        ]
      },
      {
        "id": "q48",
        "type": "mcq",
        "text": "When evaluating Access Controls, ServiceNow searches and evaluates:",
        "options": [
          "From the most generic match to the most specific match",
          "From the most specific match to the most generic match",
          "Only for matches on the current table",
          "Only for matches on the current field"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q49",
        "type": "mcq",
        "text": "Which of the following is NOT a type of annotation?",
        "options": [
          "Info Box Red",
          "Section Separator",
          "Text",
          "Line Separator",
          "Info Box Yellow"
        ],
        "correctAnswers": [
          4
        ]
      },
      {
        "id": "q50",
        "type": "msq",
        "text": "How can a developer extract data from the response body after calling a REST web service? (Select 2)",
        "options": [
          "Click the Convert Response Body button to convert the response.",
          "Use the XMLDocument2 API to extract data from XML formatted responses.",
          "Use the Convert Response Body wizard to translate the response into an object.",
          "Use the XMLDocument2 Script Include to parse the XML.",
          "Use the JSON API to convert JSON formatted responses to a JavaScript object"
        ],
        "correctAnswers": [
          1,
          4
        ]
      },
      {
        "id": "q51",
        "type": "mcq",
        "text": "What one of the following is the correct syntax for adding dynamic content to a notification's HTML message field?",
        "options": [
          "current.short_description",
          "$current.short_description",
          "${current.short_description}",
          "$short_description",
          "${short_description}"
        ],
        "correctAnswers": [
          4
        ]
      },
      {
        "id": "q52",
        "type": "mcq",
        "text": "Which method is used to retrieve system property?",
        "options": [
          "g_form.getAppProperty()",
          "gs.getProperty()",
          "g_form.getProperty()",
          "gs.getAppProperty()"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q53",
        "type": "mcq",
        "text": "How are flow variables access in the flow designer data panel?",
        "options": [
          "Newly generated icons",
          "New tabs",
          "Data pills",
          "Scratchpad variables"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q54",
        "type": "mcq",
        "text": "The option in Table configuration that allows this table to be extended from?",
        "options": [
          "Can be Extended",
          "Extensible",
          "Extended By"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q55",
        "type": "mcq",
        "text": "How does ServiceNow match inbound email to existing records?",
        "options": [
          "sys_id",
          "Subject Line",
          "Watermark",
          "Record link"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q56",
        "type": "msq",
        "text": "What are the UX (user experience) options available in Guided Application Creator? (Select 3)",
        "options": [
          "Mobile",
          "Tablet",
          "Desktop",
          "Workspace",
          "Classic"
        ],
        "correctAnswers": [
          0,
          3,
          4
        ]
      },
      {
        "id": "q57",
        "type": "mcq",
        "text": "What is the name of the intuitive development interface for building applications?",
        "options": [
          "ServiceNow Creator",
          "Guided Application Creator",
          "ServiceNow Studio",
          "App Engine Studio"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q58",
        "type": "mcq",
        "text": "Which role is required to access Guide Application Creator?",
        "options": [
          "sn_developer.app_creator",
          "sn_g_app_creator.app_creator",
          "sn_gac.app_creator",
          "sn_app_creator.app_creator"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q59",
        "type": "mcq",
        "text": "The getCurrentDomainID() method is part of which scoped class?",
        "options": [
          "ScopedDCManager",
          "Scoped GlideSession",
          "GlideRecord",
          "Scoped Domain"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q60",
        "type": "mcq",
        "text": "Which of the following function is NOT available in the ServiceNow REST API?",
        "options": [
          "PATCH",
          "DELETE",
          "POST",
          "COPY"
        ],
        "correctAnswers": [
          3
        ]
      }
    ]
  },
  {
    "id": "questionsu31",
    "title": "questions_U3 (1).pdf",
    "questions": [
      {
        "id": "q1",
        "type": "msq",
        "text": "Which of the following GlideRecord methods run a query against a database table? (Select 3)",
        "options": [
          "_get()",
          "runQuery()",
          "query()",
          "_query()",
          "get()"
        ],
        "correctAnswers": [
          2,
          3,
          4
        ]
      },
      {
        "id": "q2",
        "type": "mcq",
        "text": "If you create a SOAP Message what syntax indicates a variable to pass when the function is called?",
        "options": [
          "current.variable_name",
          "${variable_name}",
          "< variable_name >.do",
          "?WSDL< variable_name >"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q3",
        "type": "mcq",
        "text": "What are Application Files in a ServiceNow application?",
        "options": [
          "An XML export of an application's table records",
          "CSV files containing data imported into an application",
          "ServiceNow artifacts comprising an application",
          "XML exports of an application's Update Set"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q4",
        "type": "msq",
        "text": "Flow Designer supports variable data types to store record data and complex data. Which of the following are supported variable data types? (Select 3)",
        "options": [
          "Choice data type",
          "Array.Reference data type",
          "Integer data type",
          "Freedom data type",
          "Array.Boolean data type"
        ],
        "correctAnswers": [
          0,
          2,
          4
        ]
      },
      {
        "id": "q5",
        "type": "mcq",
        "text": "Which of the following is NOT a way to install an application on a ServiceNow instance?",
        "options": [
          "Install an application from the Application Repository",
          "Select the Copy button on the application record",
          "Download and install an application from the ServiceNow Share website",
          "Download and install a third-party application from the ServiceNow Store"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q6",
        "type": "mcq",
        "text": "Which one of the following is NOT a GlideUser (g_user) method?",
        "options": [
          "hasRole()",
          "hasRoleExactly()",
          "getFullName()",
          "userName()"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q7",
        "type": "mcq",
        "text": "Which of the below is not a valid state for a scheduled job in ServiceNow instance?",
        "options": [
          "Running",
          "Error",
          "Waiting for approval",
          "Ready",
          "Queued"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q8",
        "type": "mcq",
        "text": "Which one of the following is true about the Client side scripted security?",
        "options": [
          "Client side scripts have access to both GlideSystem(gs) and GlideUser(g_user) methods",
          "Client side scripts have access to the GlideSystem(gs) user methods",
          "Client side scripts have access to the GlideUser(g_user) user methods"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q9",
        "type": "mcq",
        "text": "In a business rule which of the following returns the sys_id of the current logged in user?",
        "options": [
          "g_form.getUserID()",
          "gs.getUserID()",
          "gs.getUserSysID()",
          "g_form.getUserSysID()"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q10",
        "type": "mcq",
        "text": "A graphical view of relationships among table is a _____",
        "options": [
          "Dependency view",
          "Map resource report",
          "GUI",
          "Schema map"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q11",
        "type": "mcq",
        "text": "Which of the following is true about deleting fields from a table?",
        "options": [
          "Any field can be deleted",
          "User-defined non-inherited field can be deleted",
          "Inherited field can be deleted",
          "Table record is deleted when a field is deleted"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q12",
        "type": "mcq",
        "text": "When creating an application with Guided Application Creator, which of the following is not an option for creating a table?",
        "options": [
          "Upload spreadsheet",
          "Extending table",
          "Create table from scratch",
          "Create table from template"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q13",
        "type": "msq",
        "text": "Which of the following is true about g_scratchpad? (Select 2)",
        "options": [
          "Used to push information from server to client",
          "Has default properties passed by client-side script",
          "Does not exist on mobile platform",
          "Has constructor and methods"
        ],
        "correctAnswers": [
          0,
          2
        ]
      },
      {
        "id": "q14",
        "type": "mcq",
        "text": "What records is used to track cross-scoped applications and scripts that request access to an application, application resources, event?",
        "options": [
          "ACL records",
          "Caller tracking records",
          "Restricted caller access records",
          "Cross-scope access records"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q15",
        "type": "mcq",
        "text": "When configuring a email notification, which syntax should be used to reference a property of an event triggering the notification?",
        "options": [
          "${gs.<property_name>}",
          "${current.<property_name>}",
          "${event.<property_name>}",
          "${<property_name>.getDisplayValue()}"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q16",
        "type": "mcq",
        "text": "When configuring and debugging notification, where do you navigate to see if an email was sent in response to an event?",
        "options": [
          "Systems Logs > ICE logs",
          "Systems Logs > Event",
          "Systems Logs > Email",
          "Systems Logs > Push Notification"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q17",
        "type": "mcq",
        "text": "What is the purpose of the coalesce field?",
        "options": [
          "If a match is found, a new record is created",
          "Delete duplicated record",
          "To determine if a record matches an existing record or is a new record",
          "If a match is not found, the existed record is updated"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q18",
        "type": "msq",
        "text": "Which of the following is an available feature in Studio? (Select 2)",
        "options": [
          "Push to update set",
          "Merge branches",
          "Search code",
          "Push to external source control"
        ],
        "correctAnswers": [
          2,
          3
        ]
      },
      {
        "id": "q19",
        "type": "msq",
        "text": "Which of the following accurately describes the features of a Record Producer in ServiceNow? (Select 2)",
        "options": [
          "A Record Producer always inserts records into the sc_req_item table by default",
          "Field behavior on the Record Producer form can be controlled using Catalog Client Scripts",
          "Record Producers expose the full schema of the target table to the end user",
          "Descriptive prompts can be configured to guide users instead of showing technical field labels",
          "Record Producers must be associated with a flow or workflow to function"
        ],
        "correctAnswers": [
          1,
          3
        ]
      },
      {
        "id": "q20",
        "type": "mcq",
        "text": "For Application Access there is a configuration option called Allow access to this table via web services. Which one of the following statements is true when this option is selected?",
        "options": [
          "This option restricts the ability to delete records via web services but records can always be read",
          "Even when not selected, users with the correct permissions can use web services to access the table's records",
          "This option restricts access only to SOAP web services but does not apply to REST",
          "The user performing the query via web services must have the correct permissions to access the table's records"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q21",
        "type": "mcq",
        "text": "How can an application developer control which page a user is redirected to after submitting a Record Producer form?",
        "options": [
          "Define an application property that holds the target URL",
          "Use an after Business Rule on the target table with window.redirect = \"<URL>\";",
          "Set the redirect page in the Module that launches the Record Producer",
          "Add a script to the Record Producer\u2019s Script field: producer.redirect = \"<URL>\";"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q22",
        "type": "mcq",
        "text": "Which component is handled by client-side scripts rather than server-side scripts?",
        "options": [
          "Role-based access",
          "Data storage and retrieval",
          "Playbook rules",
          "Field behavior on forms"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q23",
        "type": "mcq",
        "text": "What is the purpose of the Application Picker?",
        "options": [
          "Select an application to run",
          "Select an application as a favorite in the Application Navigator",
          "Choose an application to edit and set the Application Scope",
          "Choose an application to download and install"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q24",
        "type": "mcq",
        "text": "Which of the following is NOT a caller access field option?",
        "options": [
          "Caller Tracking",
          "Caller Restriction",
          "None",
          "Caller Permission"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q25",
        "type": "mcq",
        "text": "Which method is used to retrieve Application Property values in a script?",
        "options": [
          "gs.getProperty()",
          "g_form.getAppProperty()",
          "g_form.getProperty()",
          "gs.getAppProperty()"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q26",
        "type": "mcq",
        "text": "Assume a table called table exists and contains 3 fields: field1, field2, field3. Examine the Access Control list for table: Which field or fields can a user with the itil role read?",
        "options": [
          "field3 only",
          "filed1 and field3",
          "All fields",
          "All fields except field3"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q27",
        "type": "mcq",
        "text": "Access Control debug information identifies whether each element of an Access Control granted or denied access. The elements appear in the debug information in the order of evaluation. In which order are the elements of an Access Control evaluated?",
        "options": [
          "Conditions, Roles, Script",
          "Conditions, Script, Roles",
          "Roles, Conditions, Script",
          "Script, Conditions, Roles"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q28",
        "type": "mcq",
        "text": "What is the GlideForm Client-side scripting object?",
        "options": [
          "sn.form",
          "g_form",
          "gs.form",
          "gs_form"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q29",
        "type": "mcq",
        "text": "Which one of the following is a good practice for adding instructions to a form?",
        "options": [
          "Related links to wiki pages",
          "A Context Menu UI Action",
          "Annotations",
          "A populated read-only field"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q30",
        "type": "mcq",
        "text": "When designing and creating a form what do you create to organize fields on a form?",
        "options": [
          "Buttons",
          "Tabs",
          "Sections",
          "Related lists"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q31",
        "type": "mcq",
        "text": "Short form of the GlideForm?",
        "options": [
          "gs.form",
          "gs_form",
          "g_form"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q32",
        "type": "mcq",
        "text": "Can inherited fields be deleted from a table?",
        "options": [
          "Yes, select the red X in the left-most column in the table definition",
          "Yes, but only if they are text fields",
          "Yes, but only if there has never been any saved field data",
          "No, inherited fields cannot be deleted from a child table"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q33",
        "type": "mcq",
        "text": "What is the purpose of the Application Picker?",
        "options": [
          "Select an application to run",
          "Select an application as a favorite in the Application Navigator",
          "Choose an application to edit and set the Application Scope",
          "Choose an application to download and install"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q34",
        "type": "mcq",
        "text": "Which one of the following is NOT true for Modules?",
        "options": [
          "Modules open content pages",
          "Access to Modules is controlled with roles",
          "Every Module must be part of an Application Menu",
          "Every Module must be associated with a table"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q35",
        "type": "mcq",
        "text": "Which one of the following is true for the Application Picker?",
        "options": [
          "All custom application scope and the Global scope appear in the Application Picker",
          "All applications in ServiceNow, including baseline applications like Incident, appear in the Application Picker",
          "Only custom applications appear in the Application Picker",
          "Only downloaded applications appear in the Application Picker"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q36",
        "type": "mcq",
        "text": "When creating an application through the Guided Application Creator, which of the following is a user experience option?",
        "options": [
          "Portal",
          "Mobile",
          "Self-service",
          "Workspace"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q37",
        "type": "mcq",
        "text": "Which actions can a Business Rule take without scripting?",
        "options": [
          "Set field values and write to the system log",
          "Set field values and generate an event",
          "Set field values and add message",
          "Set field values and query the database"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q38",
        "type": "mcq",
        "text": "Application developers can specify which ServiceNow page a user sees after submitting a new record using the Record Producer UI. How is the page specified?",
        "options": [
          "Create an application property to store the URL",
          "Configure the page in the Module that opens the Record Producer UI",
          "Write an after Business Rule script for the Record Producer's table: window.redirect = \"<URL>\";",
          "Write a script in the Record Producer's Script field: producer.redirect = \"<URL>\";"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q39",
        "type": "msq",
        "text": "Identify characteristic(s) of a Record Producer. (Select 3)",
        "options": [
          "All records created using this strategy are inserted into the Requested Item [sc_req_item] table.",
          "Each field prompts the user with a question rather than a field label.",
          "They must be scripted.",
          "You can script behaviors of fields in the user interface.",
          "Graphics can be included on the user interface."
        ],
        "correctAnswers": [
          1,
          3,
          4
        ]
      },
      {
        "id": "q40",
        "type": "msq",
        "text": "Which script types execute on the server? (Select 3)",
        "options": [
          "Business Rule",
          "Client Scripts",
          "UI Policies",
          "Script Actions",
          "Scheduled Jobs"
        ],
        "correctAnswers": [
          0,
          3,
          4
        ]
      },
      {
        "id": "q41",
        "type": "mcq",
        "text": "What is the best UX format to use for lists and forms?",
        "options": [
          "Forms",
          "Lists",
          "Standard",
          "Classic"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q42",
        "type": "mcq",
        "text": "When configuring the content of an Email Notification, which syntax should be used to reference the properties of an event triggering the Notification?",
        "options": [
          "${event.<property name>}",
          "${current.<property name>}",
          "${<property name>.getDisplayValue()}",
          "${gs.<property name>}"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q43",
        "type": "mcq",
        "text": "Which one of the following is true for the Application Picker and Application Scope?",
        "options": [
          "Global is a reserved application which does not appear in the Application Picker",
          "Selecting an application from the Application Picker does not set the Application Scope",
          "Selecting an application from the Application Picker sets the Application Scope",
          "Selecting Global in the Application Picker sets the Application Scope to Incident"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q44",
        "type": "mcq",
        "text": "Which of the following can be an external data source for a ServiceNow application?",
        "options": [
          "Microsoft Excel File",
          "Data provided by a public web service using SOAP or REST",
          "CSV file",
          "All of the above"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q45",
        "type": "mcq",
        "text": "Which ATF Test step allows you to create a user with assigned roles and groups for the test?",
        "options": [
          "Create a group",
          "Impersonation",
          "Create a user",
          "Create a role"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q46",
        "type": "msq",
        "text": "What are some benefits of developing private, scoped applications? (Select 2)",
        "options": [
          "To avoid using a code repository like GitHub or GitLab",
          "To reduce risk at code collisions",
          "To enable installation and uninstallation of an application",
          "To replicate ServiceNow functions in a private scope"
        ],
        "correctAnswers": [
          1,
          2
        ]
      },
      {
        "id": "q47",
        "type": "mcq",
        "text": "Server-side scripts manage what?",
        "options": [
          "Database and backend",
          "Playbook access",
          "User access",
          "Forms and Fields"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q48",
        "type": "mcq",
        "text": "Tables that extend a table do what?",
        "options": [
          "Automatically update the application scope",
          "Do not inherit the parent\u2019s fields",
          "Sometimes inherit the parent\u2019s fields",
          "Inherit the parent\u2019s fields"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q49",
        "type": "mcq",
        "text": "What is the ServiceNow store?",
        "options": [
          "Downloadable content ServiceNow script archive",
          "Alternate name for the ServiceNow Developer Share site",
          "The source for ServiceNow Community created developer content",
          "Marketplace for free and paid certified ServiceNow applications and integrations"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q50",
        "type": "mcq",
        "text": "How can an application link to a repository behind a firewall?",
        "options": [
          "This option is not supported.",
          "Link an application to source control through a MID Server.",
          "Link an application to source control through an access token.",
          "Link an application to source control with multi-factor authentication."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q51",
        "type": "mcq",
        "text": "You are developing the MyApp application that has a table, Table A. When the MyApp application is installed on an instance, you want Table A's records to be installed as part of the application. Table A's records will be installed when:",
        "options": [
          "Table A is active and extends the Task table",
          "Table A's records are added to the application record using the Create Application Files context menu item",
          "Table A has an automatic number counter for new records",
          "Table A is not included in the System Clone > Exclude Tables list"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q52",
        "type": "mcq",
        "text": "What are Web Services?",
        "options": [
          "Methods used to create and maintain UI Pages",
          "Methods used to allow applications to connect to other software applications over a network",
          "Methods used to discover a wide variety of systems and applications",
          "They provide a customer-facing view of available services and product offerings provided by departments within the organization"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q53",
        "type": "msq",
        "text": "When debugging Email Notifications, what must you check on a user record? (Select 3)",
        "options": [
          "Active must be true.",
          "The First name and Last name fields must have values.",
          "The value in the Notification field must be set to enabled.",
          "The user must not be locked out.",
          "The Email field must have a value."
        ],
        "correctAnswers": [
          0,
          2,
          4
        ]
      },
      {
        "id": "q54",
        "type": "mcq",
        "text": "Which one of the following is a benefit of creating an Application Properties page for each application you develop?",
        "options": [
          "Application Properties allow a developer to override the application properties inherited from ServiceNow",
          "An Application Properties page is a good landing page for an application",
          "Application Properties allow a developer or admin to make changes to an application's behavior without modifying application artifacts",
          "Application users know to go to the Application Properties page to change the appearance of an application"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q55",
        "type": "mcq",
        "text": "What is a Workflow Context?",
        "options": [
          "The table for which a workflow is defined plus any conditions such as \"Active is true\"",
          "It is generated from a workflow version, executes activities, and follows transitions",
          "The business reason or process for which a workflow is designed",
          "It is a checked-out workflow which is being edited"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q56",
        "type": "mcq",
        "text": "Which one of the following database operations cannot be controlled with Application Access?",
        "options": [
          "Query",
          "Update",
          "Create",
          "Delete"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q57",
        "type": "mcq",
        "text": "Which one of the following is true for this script fragment? g_user.hasRole('x_my_app_user');",
        "options": [
          "There is no g_user.hasRole() method",
          "The method returns false only if the currently logged in user has the x_my_app_user role",
          "The method returns true only if the currently logged in user has the x_my_app_user role",
          "The method returns true if the currently logged in user has the x_my_app_user role or the admin role"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q58",
        "type": "mcq",
        "text": "When creating a table in a privately-scoped application, which four Access Controls are created for the table?",
        "options": [
          "Insert, Delete, Query, Write",
          "Create, Delete, Read, Write",
          "Create, Delete, Read, Update",
          "Insert, Delete, Query, Update"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q59",
        "type": "mcq",
        "text": "When troubleshooting and debugging notifications, where do you navigate to see if an email was sent as a response to an event?",
        "options": [
          "System Logs > Events",
          "System Logs > Emails",
          "System Logs > Push Notifications",
          "System Logs > ICE Logs"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q60",
        "type": "mcq",
        "text": "What Module Link type is used to access an Application Properties page?",
        "options": [
          "Single Record",
          "HTML (from Arguments)",
          "URL (from Arguments)",
          "Script (from Arguments)"
        ],
        "correctAnswers": [
          2
        ]
      }
    ]
  },
  {
    "id": "questionsu41",
    "title": "questions_U4 (1).pdf",
    "questions": [
      {
        "id": "q1",
        "type": "mcq",
        "text": "Which of the below is the best practice for adding instructions to a form?",
        "options": [
          "Create a Global Client Script that injects a custom HTML popup container on form load.",
          "Use Form Annotations to add styled text, headers, or lines directly onto the form layout.",
          "Embed a background workflow that emails the instructions to the user whenever they open the record.",
          "Modify the field label to include the entire instructional paragraph."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q2",
        "type": "msq",
        "text": "In the modern platform releases, how does Creator Studio fundamentally differ from the traditional ServiceNow Studio?",
        "options": [
          "Creator Studio is designed for pro-code developers to compile raw Java plugins, while traditional Studio is for low-code tasks.",
          "Creator Studio provides a simplified, guided workspace tailored for citizen developers to build basic request applications rapidly, whereas traditional Studio is an integrated development environment (IDE) meant for advanced scripting, complex security setups, and full metadata management.",
          "Creator Studio can only be accessed via mobile devices, while traditional Studio runs exclusively on desktop browsers.",
          "Traditional Studio has been completely deprecated and removed from the platform in favor of Creator Studio."
        ],
        "correctAnswers": [
          0,
          1
        ]
      },
      {
        "id": "q3",
        "type": "mcq",
        "text": "When defining a new module in ServiceNow, what happens if the roles field is left completely blank?",
        "options": [
          "The module is automatically hidden from everyone, including system administrators.",
          "The module visibility defaults to public, meaning any authenticated user on the instance can see and click the module link in their navigation pane.",
          "The platform throws a structural dictionary exception and blocks the module from saving.",
          "It inherits the exact roles configuration defined on the parent application menu automatically, and cannot be seen by anyone without those roles."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q4",
        "type": "mcq",
        "text": "When writing a server-side script using GlideRecord, what is the exact function of the setWorkflow(false) method?",
        "options": [
          "It disables all scheduled workflows from running on the platform for the next 24 hours.",
          "It prevents Business Rules engine cascades and audit events from running when the record is updated.",
          "It pauses the current script execution until an associated workflow reaches a completed state.",
          "It stops the Flow Designer execution engine on the current user session."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q5",
        "type": "mcq",
        "text": "When designing and creating a form, what do you create to organize fields on a form?",
        "options": [
          "Sections",
          "Tabs",
          "Form Layout Panels",
          "View Layers"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q6",
        "type": "mcq",
        "text": "Which of the following statements is true about Guided Application Creator?",
        "options": [
          "It is a command-line interface used only by global administrators.",
          "It provides a step-by-step guided wizard interface to quickly set up an application's name, roles, user experience layout, and initial tables.",
          "It completely replaces the need for writing server-side Script Includes.",
          "It can only create tables that extend the Task table."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q7",
        "type": "msq",
        "text": "Which business requirements and process(es) should be documented as part of the application development plan? (Choose four.)",
        "options": [
          "Business problem being solved",
          "Target audience and user persona access roles",
          "Lifecycle or workflow states of the record data",
          "Exact database indexing algorithms used by the platform back-end",
          "Inputs, outputs, and automated notification triggers"
        ],
        "correctAnswers": [
          0,
          1,
          2,
          4
        ]
      },
      {
        "id": "q8",
        "type": "msq",
        "text": "Which of the following GlideRecord methods run a query against a database table? (Choose three.)",
        "options": [
          "query()",
          "addQuery()",
          "_query()",
          "get()",
          "chooseWindow()"
        ],
        "correctAnswers": [
          0,
          2,
          3
        ]
      },
      {
        "id": "q9",
        "type": "msq",
        "text": "Which script types execute on the server? (Choose three.)",
        "options": [
          "Business Rules",
          "Script Includes",
          "Client Scripts",
          "UI Policies",
          "Script Actions"
        ],
        "correctAnswers": [
          0,
          1,
          4
        ]
      },
      {
        "id": "q10",
        "type": "mcq",
        "text": "When configuring the content of an Email Notification, which syntax should be used to reference the properties of an event triggering the Notification?",
        "options": [
          "${event.parm1}",
          "${current.event_parm1}",
          "$event.parm1",
          "event.parm1"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q11",
        "type": "msq",
        "text": "When debugging Email Notifications, what must you check on a user record? (Choose three.)",
        "options": [
          "The user must have a valid email address populated.",
          "The user profile must have the \"Notification\" preference set to Enable.",
          "The user must be explicitly assigned to the Admin role group.",
          "The user must not have an active session lockout flag.",
          "The user's subscriptions or notification device preferences must not exclude the notification."
        ],
        "correctAnswers": [
          0,
          1,
          4
        ]
      },
      {
        "id": "q12",
        "type": "msq",
        "text": "It is best practice to define the business requirements and the process(es) an application will manage as part of the application development plan. What are some of the considerations to document as part of the business process?",
        "options": [
          "The input variables and data sources required to construct a record.",
          "The step-by-step approvals and paths a process must traverse from initialization to closure.",
          "The hardware specifications of the physical servers hosting the production instance data center.",
          "The specific users or personas authorized to interact with the record at various lifecycle states."
        ],
        "correctAnswers": [
          0,
          1,
          3
        ]
      },
      {
        "id": "q13",
        "type": "msq",
        "text": "What are the features of Flow Designer? (Choose three.)",
        "options": [
          "Provides a single interface to build and orchestrate process automation flows.",
          "Requires extensive low-level assembly language programming to set up approvals.",
          "Uses natural-language and data-pill mapping to pass variables between actions.",
          "Integrates directly with Integration Hub spokes to connect with external systems.",
          "Replaces the need for creating ACL records entirely."
        ],
        "correctAnswers": [
          0,
          2,
          3
        ]
      },
      {
        "id": "q14",
        "type": "msq",
        "text": "Which of the following is an available feature in Studio? (Choose two.)",
        "options": [
          "Integrated Source Control connectivity with Git repositories.",
          "Real-time automated translation generation for form fields using voice dictation.",
          "A unified Content Management panel to search and create application files and code structures.",
          "Direct compilation of background processes into Java server archives."
        ],
        "correctAnswers": [
          0,
          2
        ]
      },
      {
        "id": "q15",
        "type": "msq",
        "text": "What can a developer do with REST API Explorer? (Choose two.)",
        "options": [
          "Discover and interact with available endpoints natively on the instance.",
          "Build completely custom visual components using React code frameworks.",
          "Automatically generate code snippets in multiple languages (such as JavaScript, Python, cURL) to execute the REST call.",
          "Permanently modify the application namespace prefix configuration."
        ],
        "correctAnswers": [
          0,
          2
        ]
      },
      {
        "id": "q16",
        "type": "msq",
        "text": "Which client-side scripts apply to Record Producers? (Choose two.)",
        "options": [
          "Catalog Client Scripts",
          "Classic Form Client Scripts",
          "Catalog UI Policies",
          "Business Rules"
        ],
        "correctAnswers": [
          0,
          2
        ]
      },
      {
        "id": "q17",
        "type": "mcq",
        "text": "When troubleshooting and debugging notifications where do you navigate to see if an email was sent in response to an event?",
        "options": [
          "System Logs > Emails",
          "System Policy > Event Logs",
          "Automated Test Framework > Run Logs",
          "Studio > Code Search"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q18",
        "type": "mcq",
        "text": "Can inherited fields be deleted from a table?",
        "options": [
          "Yes, any user can delete an inherited field using Form Designer.",
          "No, inherited fields originate from a parent table and can only be modified or deleted directly at the parent table level.",
          "Yes, but only if the child table contains zero record rows.",
          "Inherited fields automatically delete themselves if left empty."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q19",
        "type": "mcq",
        "text": "Assume a table called \"table\" exists and contains 3 fields: field1, field2, field3. Examine the Access Control list for table:table.None read Access Control for users with the admin and itil roles. table.field3 read Access Control for users with the admin role. Which field or fields can a user with the itil role read?",
        "options": [
          "field1, field2, field3",
          "field1, field2",
          "field3 only",
          "None of the fields"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q20",
        "type": "mcq",
        "text": "Which Automated Test Framework (ATF) test step is used to set up a specific user profile?",
        "options": [
          "Impersonate User",
          "Create User",
          "Allocate Persona",
          "Session Override"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q21",
        "type": "mcq",
        "text": "Modules must have a Link type. Which one of the following is a list of Link types?",
        "options": [
          "List of Records, Form, Script from Argument, URL (from Arguments)",
          "Workflow, Advanced Script Include, Client Side Alert, Client Schema",
          "Data Stream, Flow Action, Background Job, System Trigger",
          "External CSS, HTML Layout, Staging Table Map, Reference Definition"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q22",
        "type": "mcq",
        "text": "Which one of the following is a benefit of creating an Application Properties page for each application you develop?",
        "options": [
          "It completely eliminates the need to configure security parameters or Access Control Lists.",
          "It provides a clean, single centralized configuration interface for application administrators to adjust system properties without altering background source code files.",
          "It speeds up the local network connection throughput speeds.",
          "It automatically translates the application layout into multiple global languages."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q23",
        "type": "mcq",
        "text": "What field type would you select if you want to query records from another table on a form?",
        "options": [
          "Choice",
          "String",
          "Reference",
          "Document"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q24",
        "type": "mcq",
        "text": "What is the Endpoint when configuring a REST Message?",
        "options": [
          "The destination web address URL where the integration requests are transmitted.",
          "The unique internal name assigned to the Script Include class.",
          "The specific database index key used to track API usage logs.",
          "The local script statement used to terminate an execution sequence."
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q25",
        "type": "msq",
        "text": "What data types of Flow Designer variables are supported to store record data and complex data? (Choose three.)",
        "options": [
          "Reference",
          "Object",
          "Floating Matrix",
          "Array.Object",
          "Binary Stream"
        ],
        "correctAnswers": [
          0,
          1,
          3
        ]
      },
      {
        "id": "q26",
        "type": "mcq",
        "text": "What happens if a record producer script aborts the record generation process in ServiceNow?",
        "options": [
          "The browser crashes and requires a session termination.",
          "The platform stops the database record insertion, but any configured wizard info text or error logs are still displayed to the user profile interface.",
          "The instance automatically flags the user profile record as inactive.",
          "The target table schema layout is wiped out entirely."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q27",
        "type": "mcq",
        "text": "Which ATF Test step allows you to create a user with speeded roles and groups for the test?",
        "options": [
          "Impersonate Profile",
          "Create User",
          "User Context Assignment",
          "Group Mock Step"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q28",
        "type": "mcq",
        "text": "What is the purpose of the coalesce field when importing data?",
        "options": [
          "To combine three separate text string columns into a single field name.",
          "To check for existing target table matching records to decide whether to update the existing row or insert a brand new record.",
          "To force secure password encryption parameters on import files.",
          "To delete duplicate entries from the staging import set table automatically."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q29",
        "type": "msq",
        "text": "Which method can be used to install an application on a ServiceNow instance? (Choose three.)",
        "options": [
          "Download and install package from the Application Repository.",
          "Direct deployment integration from a connected Source Control Git repository.",
          "Import an application package directly via the ServiceNow Store.",
          "Uploading raw database binary compilation files via an FTP utility.",
          "Attaching raw JavaScript text blocks to an email inbox message."
        ],
        "correctAnswers": [
          0,
          1,
          2
        ]
      },
      {
        "id": "q30",
        "type": "msq",
        "text": "Why would you build a custom app? (Choose two.)",
        "options": [
          "To replace outdated spreadsheet tracking routines with auditable, automated enterprise workflows.",
          "To extend platform service functionality to departments without a native base-system application solution.",
          "To completely override all default core database access protocols globally.",
          "To allow all system users full read and write clearance into the core system logs."
        ],
        "correctAnswers": [
          0,
          1
        ]
      },
      {
        "id": "q31",
        "type": "msq",
        "text": "The Task table is an example of which of the following? (Choose two.)",
        "options": [
          "Base Table",
          "Parent Table",
          "Staging Table",
          "Child Table"
        ],
        "correctAnswers": [
          0,
          1
        ]
      },
      {
        "id": "q32",
        "type": "mcq",
        "text": "Server-side scripts manage what?",
        "options": [
          "Client-side button animation effects.",
          "Real-time browser cursor placement movements.",
          "Core database modifications, business logic calculations, and system integration workflows.",
          "Rendering CSS stylesheet modifications inside the user's local layout window."
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q33",
        "type": "mcq",
        "text": "Which of the following methods is NOT part of the ServiceNow REST API?",
        "options": [
          "GET",
          "POST",
          "OPTIONS",
          "DELETE"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q34",
        "type": "msq",
        "text": "How can an application respond to an Event triggered by the gs.eventQueue() method? (Choose two.)",
        "options": [
          "Initiate an asynchronous Script Action.",
          "Execute a Client-Callable UI Policy immediately.",
          "Trigger an Email Notification configured to look for that event name.",
          "Terminate the user's login session instantly."
        ],
        "correctAnswers": [
          0,
          2
        ]
      },
      {
        "id": "q35",
        "type": "mcq",
        "text": "Is it possible to change an application's scope?",
        "options": [
          "Yes, by modifying the scope string value directly inside the dictionary table properties field at any time.",
          "No, once an application's scope prefix is initialized and defined, it is completely permanent and cannot be dynamically changed or reassigned to a different scope boundary.",
          "Yes, but only if the application contains less than five active code files.",
          "Yes, the Application Picker automatically shifts all historical scopes when toggled."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q36",
        "type": "mcq",
        "text": "Which of the following is NOT a caller access field option?",
        "options": [
          "None",
          "Tracking",
          "Enforcing",
          "Allowed"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q37",
        "type": "mcq",
        "text": "A graphical view of relationships among tables is a .",
        "options": [
          "Schema Map",
          "Transform Layout Diagram",
          "Dictionary Flowchart",
          "Table Cross-Matrix"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q38",
        "type": "msq",
        "text": "What are the ways to designate data tables when using Guided Application Creator (GAC)? (Choose three.)",
        "options": [
          "Create a custom table from scratch by manually inserting lines.",
          "Extend an existing platform base table (like Task).",
          "Import an existing spreadsheet file structure (like an XLSX sheet) to generate the schema automatically.",
          "Link directly to an external third-party SQL engine cloud architecture.",
          "Download a raw binary documentation archive from the developer site."
        ],
        "correctAnswers": [
          0,
          1,
          2
        ]
      },
      {
        "id": "q39",
        "type": "mcq",
        "text": "Which one of the following is a good practice for adding instructions to a form?",
        "options": [
          "Implement Form Annotations to show styled text blocks contextually within the field groupings.",
          "Utilize alert() statement alerts on every single page initialization script loop.",
          "Append long text blocks onto field labels.",
          "Configure background script inclusions that run popups constantly."
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q40",
        "type": "msq",
        "text": "When debugging Email Notifications what must you check on a user record? (Choose two.)",
        "options": [
          "The user record's active checkbox must be marked true.",
          "The user profile must contain a verified, populated email address field string.",
          "The user must belong to the specialized integration tester security assignment group.",
          "The user profile must have its language preference changed to match the system language code."
        ],
        "correctAnswers": [
          0,
          1
        ]
      },
      {
        "id": "q41",
        "type": "msq",
        "text": "What happens when an existing table is extended? (Choose three.)",
        "options": [
          "The new child extended table inherits all fields from the parent table automatically.",
          "The child table gets a completely separate copy of the parent's data rows, keeping them fully distinct.",
          "Any custom fields added to the child table are restricted to the child table and do not pollute the parent table schema.",
          "Database Access Control Lists (ACLs) can be inherited from the parent table structure.",
          "The parent table is permanently locked and cannot receive further configuration changes."
        ],
        "correctAnswers": [
          0,
          2,
          3
        ]
      },
      {
        "id": "q42",
        "type": "mcq",
        "text": "What is the purpose of the Application Picker?",
        "options": [
          "To choose which software applications to completely delete from the production database instance.",
          "To select the active application scope context that developers are currently working inside when creating or updating configuration files.",
          "To assign access licensing bundles onto user roles.",
          "To route incoming integration requests to specific web servers."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q43",
        "type": "mcq",
        "text": "When creating application tables a user role is automatically added to the table record. Which other role does an application typically have?",
        "options": [
          "User [x_company_app_user] and Administrator [x_company_app_admin]",
          "Security Debugger [security_admin]",
          "Integration Client [rest_service]",
          "Global Developer [itil_admin]"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q44",
        "type": "mcq",
        "text": "Which one of the following objects CANNOT be used in a Script Action script?",
        "options": [
          "current",
          "event",
          "g_form",
          "gs"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q45",
        "type": "mcq",
        "text": "How can an application link to a repository behind a firewall?",
        "options": [
          "By utilizing an internal MID Server to route Git integration traffic safely across the corporate firewall boundaries.",
          "By temporarily turning off instance security controls.",
          "By copying raw database files manually onto an open public cloud directory.",
          "Source Control connections are impossible if any corporate firewall boundaries exist."
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q46",
        "type": "mcq",
        "text": "What is a function of an update set in ServiceNow Studio?",
        "options": [
          "To encrypt underlying JavaScript logic arrays.",
          "To package and track system configuration changes so they can be moved cleanly as a group between different instances.",
          "To execute automated stress testing configurations against custom interface pages.",
          "To manage the active user profile allocation limits."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q47",
        "type": "msq",
        "text": "Which items are valid UI Action types in ServiceNow? (Choose three.)",
        "options": [
          "Form button",
          "Form link",
          "Client Script Alert",
          "List choice",
          "Scheduled Trigger"
        ],
        "correctAnswers": [
          0,
          1,
          3
        ]
      },
      {
        "id": "q48",
        "type": "mcq",
        "text": "What occurs when an existing table is extended in ServiceNow?",
        "options": [
          "The parent table is automatically deleted to save database storage blocks.",
          "The new child table inherits the exact fields, configurations, and baseline properties of the parent table, while maintaining its own distinct table identity.",
          "Scripts on the parent table are completely blocked from running.",
          "The system encrypts all historical record strings."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q49",
        "type": "mcq",
        "text": "An application called \"My App\" has a table \"MyAppTable\" with this Application Access configuration: Accessible from: All application scopes, Can read: Selected, Can delete: Not selected, Allow configuration: Selected. Which of the following is true based on this configuration?",
        "options": [
          "Scripts running inside external scopes can query and read records from MyAppTable, and can create configuration files (like business rules) targeting this table, but cannot delete records from it.",
          "No script outside the My App scope can view or read records.",
          "External scripts can delete records freely but cannot perform queries.",
          "All users on the web can drop the entire table schema using web services."
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q50",
        "type": "mcq",
        "text": "You are developing the \"MyApp\" application that has a table \"Table A\". When the MyApp application is installed on an instance, you want Table A's records to be installed as part of the application. Table A's records will be installed when:",
        "options": [
          "The records are explicitly added to the application payload via the \"Create Application File\" interface or marked as Demo Data / Application Metadata.",
          "The records contain fewer than 10 text characters.",
          "The table access settings have Allow Configuration unselected.",
          "Any system user opens Table A using a desktop browser."
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q51",
        "type": "mcq",
        "text": "Which of the following is NOT a way to install an application on a ServiceNow instance?",
        "options": [
          "Pulling the installation package directly from the corporate Application Repository.",
          "Importing an update set XML file manually via the Local Update Sets menu.",
          "Installing the verified application product via the public ServiceNow Store interface.",
          "Copying and pasting the raw Java bytecode into a background execution script block."
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q52",
        "type": "msq",
        "text": "Which are reasons an application could be developed on the ServiceNow platform? (Choose three.)",
        "options": [
          "To take advantage of built-in reporting engines and dashboard layouts natively.",
          "To completely build heavy 3D graphical engineering modeling tools.",
          "To leverage enterprise identity tracking, authentication, and security access permissions natively.",
          "To accelerate deployment using ready-made communication channels (such as notifications, email handlers, and approvals).",
          "To fully replace local client operating systems like Windows or macOS."
        ],
        "correctAnswers": [
          0,
          2,
          3
        ]
      },
      {
        "id": "q53",
        "type": "mcq",
        "text": "What are web services?",
        "options": [
          "Internal desktop screen-sharing drivers.",
          "Web-based technology applications that allow separate, distinct software systems to exchange data and talk to each other over a network using standardized formatting parameters (like JSON or XML).",
          "Web browser plugins that render custom audio tracks.",
          "Automated physical server cooling scripts."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q54",
        "type": "msq",
        "text": "Which objects are used as part of the client-side scripting API? (Choose two.)",
        "options": [
          "g_form",
          "current",
          "g_user",
          "gs"
        ],
        "correctAnswers": [
          0,
          2
        ]
      },
      {
        "id": "q55",
        "type": "mcq",
        "text": "ExportItem table is extended from Item Table with the additional column of \"ItemCountry\" added. The Item table contains the columns \"ItemName\" and \"ItemQty\". Which fields are available in the ExportItem Table?",
        "options": [
          "ItemCountry only",
          "ItemName, ItemQty, ItemCountry (alongside system-generated columns like sys_id, sys_created_on)",
          "ItemName, ItemQty only",
          "Only system columns are visible on child structures"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q56",
        "type": "mcq",
        "text": "Which one of the following is true for the Application Picker and Application Scope?",
        "options": [
          "The Application Picker has no effect on where newly created configuration records are assigned.",
          "Toggling the active selection in the Application Picker updates your current working application scope context, ensuring any new files you create map directly to that selected scope.",
          "Changing the scope via the picker automatically alters the scope text strings of all historical system records.",
          "Only global applications appear inside the Application Picker list."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q57",
        "type": "mcq",
        "text": "If you create a SOAP Message what syntax indicates a variable to pass when the function is called?",
        "options": [
          "${variable_name}",
          "_variable_name",
          "_var:variable_name",
          "current.variable_name"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q58",
        "type": "mcq",
        "text": "Which server-side object provides methods for working with dates when writing a script in a privately scoped application?",
        "options": [
          "GlideDateTime",
          "gs.dateGenerate()",
          "CalendarDate",
          "sys_date"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q59",
        "type": "msq",
        "text": "Which of the following statements must evaluate to true for a user to pass an Access Control? (Choose three.)",
        "options": [
          "The user must possess at least one of the roles listed in the Roles configuration section.",
          "The condition builder filter parameters must evaluate to true.",
          "The advanced script field must evaluate to true or return true.",
          "The user must be explicitly impersonating a system administrator account.",
          "The table must contain fewer than 10,000 records."
        ],
        "correctAnswers": [
          0,
          1,
          2
        ]
      },
      {
        "id": "q60",
        "type": "mcq",
        "text": "Which class is NOT part of the Client side scoped APIs?",
        "options": [
          "GlideForm",
          "GlideUser",
          "GlideRecord (Standard client variant)",
          "GlideSystem"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q61",
        "type": "msq",
        "text": "What are the benefits of storing the majority of an Application's server-side script logic in a Script Include?",
        "options": [
          "This makes execution faster.",
          "Only run when called from a script.",
          "The script logic can be hidden when the Application is installed from the ServiceNow Store.",
          "For some changes to application logic there is only one place to make edits."
        ],
        "correctAnswers": [
          1,
          2,
          3
        ]
      },
      {
        "id": "q62",
        "type": "mcq",
        "text": "When configuring a REST Message what syntax indicates passing a variable during a function call?",
        "options": [
          "${variable_name}",
          "?variable_name",
          "[variable_name]",
          "var.variable_name"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q63",
        "type": "mcq",
        "text": "Which method is used to retrieve Application Property values in a script?",
        "options": [
          "gs.getProperty()",
          "g_form.getProperty()",
          "current.getProperty()",
          "gs.getAppProperty()"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q64",
        "type": "mcq",
        "text": "When can the value \"Protected\" be leveraged in a Protected Policy for a Script Include?",
        "options": [
          "When the application is downloaded and installed from the centralized Application Repository or public ServiceNow Store.",
          "Whenever an administrator logs in via a mobile interface.",
          "Only when the script operates inside the global system application scope.",
          "When update sets are manually merged within a local environment."
        ],
        "correctAnswers": [
          0
        ]
      }
    ]
  },
  {
    "id": "questionsu51",
    "title": "questions_U5 (1).pdf",
    "questions": [
      {
        "id": "q1",
        "type": "mcq",
        "text": "What records are used to track cross-scope applications or scripts that request access to an application resource or event?",
        "options": [
          "Restricted caller access records",
          "Caller tracking records",
          "Access control level records",
          "Cross-scope access records"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q2",
        "type": "mcq",
        "text": "What is a characteristic of Modules?",
        "options": [
          "They must be explicitly compiled into binary code before execution.",
          "They act as individual links or navigation items nestled inside an Application Menu in the Navigator pane.",
          "They can only be configured by global administrators.",
          "They automatically wipe out related target data records when deleted."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q3",
        "type": "msq",
        "text": "Which one of the following database operations can be controlled with Application Access? (Choose 3)",
        "options": [
          "Can read",
          "Can create",
          "Can alter schema",
          "Can update",
          "Can encrypt"
        ],
        "correctAnswers": [
          0,
          1,
          3
        ]
      },
      {
        "id": "q4",
        "type": "mcq",
        "text": "When creating an application through the Guided Application Creator, which of the following is NOT an option for creating a table?",
        "options": [
          "Create a custom table from scratch",
          "Extend an existing platform base table",
          "Import an existing spreadsheet file layout",
          "Link directly to a third-party legacy SQL database via an ODBC driver string"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q5",
        "type": "mcq",
        "text": "Which Client-side scoped API class can be used as a replacement for GlideRecord?",
        "options": [
          "GlideQueryClient",
          "GlideAjax",
          "FormQuery",
          "BrowserRecord"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q6",
        "type": "mcq",
        "text": "Which one of the following is NOT true for Modules?",
        "options": [
          "Modules can be secured using explicit user access roles.",
          "Every single Module must point directly to a specific database table list view and cannot open external web URLs.",
          "Modules reside inside a parent Application Menu hierarchy context.",
          "Modules can be hidden or made visible dynamically based on role configurations."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q7",
        "type": "mcq",
        "text": "Which of the following is NOT a Flow Designer feature?",
        "options": [
          "Natural-language tracking variables represented as data pills.",
          "A unified, low-code layout interface to build approval sequences and tasks.",
          "Direct deployment of server-side background logic compilation into compiled C++ binary packages.",
          "Out-of-the-box integration actions via Integration Hub Spokes."
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q8",
        "type": "mcq",
        "text": "When selecting a data type for a field that will be displayed on a form, which of the following statements is NOT correct?",
        "options": [
          "Reference fields display a lookup glass to query records from a foreign table.",
          "Choice fields present a static list of option values to select from.",
          "A standard text field automatically converts any alphabetical string into numeric integers behind the scenes.",
          "True/False fields render as selectable check box options on a form view."
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q9",
        "type": "msq",
        "text": "Flow Designer supports variable data types to store record data and complex data. Which of the following are supported variable data types? (Choose three.)",
        "options": [
          "Reference",
          "Object",
          "Floating Multi-Array",
          "Array.Object",
          "Binary Core Vector"
        ],
        "correctAnswers": [
          0,
          1,
          3
        ]
      },
      {
        "id": "q10",
        "type": "mcq",
        "text": "Which one of the following is true for the Application Picker?",
        "options": [
          "It completely locks down all tables on the instance to a read-only state.",
          "Toggling the active picker choice changes your current working application scope context so that newly created configuration files are correctly assigned.",
          "It forces a mandatory environment update set rollback whenever clicked.",
          "It can only display global-scope system applications."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q11",
        "type": "mcq",
        "text": "What is displayed to delegated developers to package changes for deployment in ServiceNow Studio?",
        "options": [
          "The Team Development Code Collision Visualizer",
          "The Publish dialog interface options panel",
          "The background script execution console window",
          "The Update Set manual XML export wizard"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q12",
        "type": "msq",
        "text": "What are some benefits of developing private scoped applications? (Choose two.)",
        "options": [
          "They grant any unauthenticated internet user total access to read system database logs.",
          "They establish a clear namespace boundary that protects application configurations and logic from accidental degradation by out-of-scope code adjustments.",
          "They eliminate the need for ever configuring user authentication or roles.",
          "They simplify software uninstallation and platform deployment lifecycles by neatly grouping application files together."
        ],
        "correctAnswers": [
          1,
          3
        ]
      },
      {
        "id": "q13",
        "type": "mcq",
        "text": "Which one of the following is NOT part of the Form Designer?",
        "options": [
          "Page header toolbar with saving commands",
          "Left-hand panel displaying available Field types and existing columns",
          "Schema Map interactive visualization link nodes",
          "The central main Form Layout canvas workspace"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q14",
        "type": "mcq",
        "text": "Which server-side API debug log method is available for scoped applications?",
        "options": [
          "gs.log()",
          "gs.info()",
          "gs.print()",
          "gs.writeLog()"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q15",
        "type": "mcq",
        "text": "What is the ServiceNow store?",
        "options": [
          "A hardware retail store owned by ServiceNow to purchase local backup servers.",
          "A commercial enterprise marketplace where customers can discover, test, purchase, and deploy certified, pre-built applications developed by partners and ServiceNow vendors.",
          "A localized storage folder located on the user's hard drive space.",
          "An internal debugging tool used to track memory utilization."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q16",
        "type": "mcq",
        "text": "Client-side scripts manage what?",
        "options": [
          "Direct adjustments to database tables and background server calculations.",
          "Immediate, dynamic user interface (UI) interactions inside the user's web browser window.",
          "Generating scheduled email transmissions that send out at midnight.",
          "Re-indexing background platform search records."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q17",
        "type": "msq",
        "text": "Identify characteristic(s) of a Record Producer. (Choose three.)",
        "options": [
          "It presents a user-friendly intake form interface within the Service Catalog.",
          "It maps variable inputs directly into data columns on a single target production table record.",
          "It is strictly used to create entries only on the core Group table.",
          "It runs Catalog Client Scripts and Catalog UI Policies to keep forms interactive.",
          "It completely bypasses all system data validation rules."
        ],
        "correctAnswers": [
          0,
          1,
          3
        ]
      },
      {
        "id": "q18",
        "type": "mcq",
        "text": "Which actions can a Business Rule take without scripting?",
        "options": [
          "Delete rows from foreign system tables across web services.",
          "Set field values automatically and add system messages (such as form info or error alerts).",
          "Permanently modify the user's local operating system registry files.",
          "Generate custom CSS theme files dynamically on the browser."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q19",
        "type": "msq",
        "text": "When creating an application through the Guided Application Creator what are the options for creating a table? (Choose three.)",
        "options": [
          "Create table from scratch",
          "Upload a spreadsheet file (like an Excel file layout)",
          "Extend an existing table",
          "Copy paste raw Java source archives",
          "Download a backup template from an external FTP path"
        ],
        "correctAnswers": [
          0,
          1,
          2
        ]
      },
      {
        "id": "q20",
        "type": "mcq",
        "text": "What is the Event Registry?",
        "options": [
          "A list that logs every email address that has ever bounced on the network.",
          "A central registration table that logs and defines valid event names that the system can recognize, queue, and react to via notifications or script actions.",
          "An internal database index tracking browser performance times.",
          "A folder containing all UI Action button click counters."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q21",
        "type": "msq",
        "text": "What is a reason for building a custom application? (Choose two.)",
        "options": [
          "To replace manual tracking methods (like spreadsheets and scattered emails) with structured, automated enterprise workflows.",
          "To completely block the global instance administrator from viewing any part of the database.",
          "To build customized operational tools for specialized business processes when no core platform application satisfies the requirements.",
          "To bypass all network firewall security parameters automatically."
        ],
        "correctAnswers": [
          0,
          2
        ]
      },
      {
        "id": "q22",
        "type": "mcq",
        "text": "Assume a table called \"table\" exists and contains 3 fields: field1, field2, field3. Examine the Access Control list for table: table.None read Access Control for users with the admin and itil roles table.* read Access Control for users with the admin role table.field3 read Access Control for users with the itil role Which field or fields can a user with the itil role read?",
        "options": [
          "field1, field2, field3",
          "field3 only",
          "field1, field2",
          "None of the fields"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q23",
        "type": "mcq",
        "text": "What is the best UX format to use for lists and forms?",
        "options": [
          "Terminal Command lines",
          "Classic Forms and Lists / Workspaces depending on user persona requirements",
          "Single raw un-formatted HTML text blocks",
          "Multi-window floating canvas models"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q24",
        "type": "msq",
        "text": "In a privately-scoped application which methods are used for logging messages in server-side scripts? (Choose 3.)",
        "options": [
          "gs.info()",
          "gs.warn()",
          "gs.error()",
          "gs.log()",
          "gs.print()"
        ],
        "correctAnswers": [
          0,
          1,
          2
        ]
      },
      {
        "id": "q25",
        "type": "mcq",
        "text": "Which one of the following database operations cannot be controlled with Application Access?",
        "options": [
          "Can create",
          "Can read",
          "Can drop table",
          "Can update"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q26",
        "type": "mcq",
        "text": "Application developers can specify which ServiceNow page a user sees after submitting a new record using the Record Producer UI. How is the page specified?",
        "options": [
          "By configuring the producer.url_redirect variable parameter within the Record Producer's script field.",
          "By modifying the global navigation properties of the entire instance.",
          "By writing a client-side alert popup that triggers on submission.",
          "The destination cannot be changed and always defaults to a blank dashboard."
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q27",
        "type": "msq",
        "text": "Which of the following is true about g_scratchpad? (Choose two.)",
        "options": [
          "It is a server-side global variable that cannot be read by browsers.",
          "It is an object container filled on the server via a Display Business Rule to pass data down to client scripts.",
          "It can only store binary attachment files.",
          "It allows client-side scripts to access server-calculated variables without initiating additional asynchronous background queries."
        ],
        "correctAnswers": [
          1,
          3
        ]
      },
      {
        "id": "q28",
        "type": "mcq",
        "text": "What is a scoped application that contains Flow Designer actions tailored for a specific application or record type?",
        "options": [
          "Integration Hub Spoke",
          "Script Archive Package",
          "Data Stream Definition",
          "Workflow Template"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q29",
        "type": "msq",
        "text": "What is required to link a ServiceNow application to a Git repository? (Choose three.)",
        "options": [
          "URL path to the target Git repository",
          "Authentication credentials (like a username and personal access token)",
          "The target database backup hardware serial key",
          "An active, empty repository branch configuration on the source control server",
          "A minimum of 500 lines of custom script files saved in the application"
        ],
        "correctAnswers": [
          0,
          1,
          3
        ]
      },
      {
        "id": "q30",
        "type": "mcq",
        "text": "For Application Access there is a configuration option called \"Allow access to this table via web services\". Which one of the following statements is true when this option is selected?",
        "options": [
          "The table schema is deleted if any integration endpoint encounters a transmission error.",
          "Authorized users and cross-scope integrations can interact with this table's records using standard incoming REST or SOAP API endpoints.",
          "The table becomes public and visible to the open internet without any authorization checks.",
          "All internal business rules on the table are turned off."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q31",
        "type": "mcq",
        "text": "There is a basic strategy when creating a Utils Script Include. Identify the step that does not belong.",
        "options": [
          "Formulate a unique class name matching the script include name.",
          "Set the Accessible from field to match the intended visibility boundary.",
          "Extend an existing client-side class like GlideAjax.",
          "Write prototype functions inside the script structure."
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q32",
        "type": "mcq",
        "text": "Which one of the following is true for this script fragment? g_user.hasRole('x_my_app_year_user');",
        "options": [
          "It can only be executed in a server-side Script Include.",
          "It returns true if the currently logged-in user has the specified role, or if they hold the global admin role.",
          "It throws a runtime exception if the user does not explicitly have the role assigned directly.",
          "It permanently assigns the role to the user's session state."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q33",
        "type": "msq",
        "text": "Which options are strategies for debugging client-side scripts? (Choose two.)",
        "options": [
          "Using jslog() statements to output text directly to the browser's JavaScript Log window.",
          "Activating the Field Watcher to trace field modifications in real time.",
          "Reviewing background execution messages written using gs.log().",
          "Setting breakpoints inside server-side Script Actions."
        ],
        "correctAnswers": [
          0,
          1
        ]
      },
      {
        "id": "q34",
        "type": "mcq",
        "text": "What is the GlideForm Client-side scripting object?",
        "options": [
          "current",
          "g_form",
          "gs",
          "g_scratchpad"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q35",
        "type": "mcq",
        "text": "Access Control debug information identifies whether each element of an Access Control granted or denied access. The elements appear in the debug information in the order of evaluation. In which order are the elements of an Access Control evaluated?",
        "options": [
          "Role, Script, Condition",
          "Condition, Script, Role",
          "Role, Condition, Script",
          "Script, Condition, Role"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q36",
        "type": "mcq",
        "text": "Which one of the following is the correct Link Type to select when creating a module which opens the Record Producer UI for a user rather than the ServiceNow form UI?",
        "options": [
          "List of Records",
          "Form",
          "URL (from Arguments)",
          "Script from Argument"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q37",
        "type": "msq",
        "text": "What data types of Flow Variables are supported to store record data? (Choose three.)",
        "options": [
          "Reference",
          "Object",
          "Floating Vector",
          "Array.Object",
          "Text Stream"
        ],
        "correctAnswers": [
          0,
          1,
          3
        ]
      },
      {
        "id": "q38",
        "type": "mcq",
        "text": "What plugin enables the Guided Application Creator?",
        "options": [
          "com.snc.apps_creator",
          "com.glide.sn_app_creator",
          "com.snc.guided_app_creator",
          "com.snc.studio_wizard"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q39",
        "type": "mcq",
        "text": "When writing a Client Script to provide feedback targeted at a specific field which method should be used?",
        "options": [
          "g_form.addInfoMessage()",
          "g_form.showFieldMsg()",
          "g_form.showNotification()",
          "alert()"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q40",
        "type": "msq",
        "text": "What are three ServiceNow table creation methods? (Choose three.)",
        "options": [
          "Create a custom table from scratch by declaring individual field structures.",
          "Upload and parse an external data file spreadsheet (like an Excel sheet layout).",
          "Extend an existing base platform schema table (such as Task).",
          "Inject raw compiled binary SQL array tables using background processors.",
          "Copy paste unformatted text lists straight into the application dictionary layout."
        ],
        "correctAnswers": [
          0,
          1,
          2
        ]
      },
      {
        "id": "q41",
        "type": "mcq",
        "text": "Tables that extend a table do what?",
        "options": [
          "Automatically delete all data records from the root parent table structure.",
          "Function as a child table, automatically inheriting all fields, default values, and baseline structural properties defined on the parent table.",
          "Convert all inherited string data categories into numeric data definitions.",
          "Force the parent table dictionary to enter an un-editable locked state."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q42",
        "type": "mcq",
        "text": "What does the \"Read-only\" protection policy for Script Includes allow in a custom application?",
        "options": [
          "It allows users to run the code, but blocks them from viewing or altering the underlying script contents when deployed via an app repository.",
          "It allows subscribers to view the internal script source code, but locks it from being modified or overwritten on their local instance.",
          "It completely hides the file record from the application file menu list.",
          "It disables the Script Include from making outward REST data calls."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q43",
        "type": "msq",
        "text": "Why are application files important? (Choose two.)",
        "options": [
          "They represent the configuration metadata records that make up an application's design, logic, and structure.",
          "They host actual operational data records (like active user login lists) across company sites.",
          "They are the distinct files bundled together and tracked within an application scope when publishing or moving software updates between instances.",
          "They automatically change the server's CPU allocation rates dynamically."
        ],
        "correctAnswers": [
          0,
          2
        ]
      },
      {
        "id": "q44",
        "type": "mcq",
        "text": "Which table in ServiceNow stores the details of customizations included in an update set?",
        "options": [
          "Update Set [sys_update_set]",
          "Customer Update [sys_update_xml]",
          "Dictionary Override [sys_dictionary_override]",
          "Metadata Tracking [sys_metadata]"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q45",
        "type": "mcq",
        "text": "What is a workflow context?",
        "options": [
          "The visual design layout canvas inside the legacy editor.",
          "A specific runtime execution instance of a published workflow tracking live record data transitions.",
          "The security classification level assigned to script includes.",
          "A text placeholder file inside source control branches."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q46",
        "type": "msq",
        "text": "Which are valid caller access field options? (Choose three.)",
        "options": [
          "None",
          "Tracking",
          "Enforcing",
          "Allowed",
          "Absolute"
        ],
        "correctAnswers": [
          0,
          1,
          2
        ]
      },
      {
        "id": "q47",
        "type": "mcq",
        "text": "What is the default module name when a new application table is created?",
        "options": [
          "New Record",
          "Pluralized version of the Table Label string",
          "Open Tasks",
          "Staging Import log"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q48",
        "type": "mcq",
        "text": "Which feature can be used to add instructions to a form?",
        "options": [
          "Form Annotations",
          "Global Client Alerts",
          "Title Layout Overrides",
          "Dictionary System Popups"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q49",
        "type": "mcq",
        "text": "What is the ServiceNow App Repository?",
        "options": [
          "A public open-source website to download experimental community script components.",
          "A centralized cloud storage service that allows companies to securely publish, manage, version control, and deploy custom scoped applications internally across all their corporate instances.",
          "A hardware box inside data centers used to encrypt data backups.",
          "A specialized reporting table that counts active software licenses."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q50",
        "type": "msq",
        "text": "Why create Applications in ServiceNow?",
        "options": [
          "To replace outdated, inadequate custom business applications and processes.",
          "To extend service delivery and management to all enterprise departments.",
          "To allow users full access to all ServiceNow tables, records, and fields.",
          "To extend the value of ServiceNow."
        ],
        "correctAnswers": [
          0,
          1,
          3
        ]
      },
      {
        "id": "q51",
        "type": "mcq",
        "text": "When a ServiceNow instance requests information from an external web service, ServiceNow is the web service:",
        "options": [
          "Provider",
          "Consumer",
          "Endpoint",
          "Broker"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q52",
        "type": "mcq",
        "text": "When crafting a scoped application that contains flow actions, what is the application called?",
        "options": [
          "Integration Hub Spoke",
          "Logic Pipeline Bundle",
          "Flow Interface Template",
          "Script Library Package"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q53",
        "type": "mcq",
        "text": "What Module Link type is used to access an Application Properties page?",
        "options": [
          "URL (from Arguments)",
          "List of Records",
          "HTML Layout View",
          "Script from Argument"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q54",
        "type": "mcq",
        "text": "What functionality is supported by Flow Designer?",
        "options": [
          "Executing a series of multi-step approvals, data validations, tasks, and notifications based on clear trigger rules.",
          "Compiling local client browser device configuration paths natively.",
          "Modifying CSS layouts dynamically using browser mouse tracking algorithms.",
          "Overriding raw database storage schema engines completely."
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q55",
        "type": "mcq",
        "text": "In an Email Notification, which one of the following is NOT true for the Weight field?",
        "options": [
          "A weight value of 0 means the notification will always send.",
          "Only notifications with the highest weight values are sent when multiple triggers match.",
          "Notifications with a lower weight value take precedence over higher weight values.",
          "It is used to suppress duplicate or competing notifications."
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q56",
        "type": "mcq",
        "text": "How can Administrators expand the list of supported file types for code search in ServiceNow Studio?",
        "options": [
          "By appending extension values directly into the Application Service Text Search system properties.",
          "By rewriting the internal core Java search binaries inside Studio.",
          "It is a hardcoded property that can never be modified under any scenario.",
          "By uploading an update set containing image files."
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q57",
        "type": "msq",
        "text": "Once an application is ready to share, which of the following methods of publishing are supported by ServiceNow? (Choose three.)",
        "options": [
          "Publish to the corporate Application Repository.",
          "Export the application structure to an Update Set.",
          "Publish to the public ServiceNow Store.",
          "Email the raw text components directly to another instance's intake address.",
          "Copy paste raw database binary files into an open FTP server."
        ],
        "correctAnswers": [
          0,
          1,
          2
        ]
      },
      {
        "id": "q58",
        "type": "mcq",
        "text": "Which of the following is true about deleting fields from a table?",
        "options": [
          "Custom fields created directly on a table can be deleted, which will automatically remove that column and purge all associated data across all record rows.",
          "Fields passed down from an extended parent table can be deleted from the child view at any time.",
          "Deleting a field converts all historical record entries into unreadable encrypted text block logs.",
          "Only data rows are dropped, but the table column structure remains forever."
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q59",
        "type": "mcq",
        "text": "When creating a table in a privately-scoped application, which four Access Controls are created for the table?",
        "options": [
          "Create, Read, Write, Delete",
          "Read, Update, Insert, Package",
          "Create, Read, Personalize, Administer",
          "Read, Write, Execute, Coalesce"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q60",
        "type": "mcq",
        "text": "What happens to the List view when a new field is added to an existing table?",
        "options": [
          "The new field is automatically added as the very first column in all list views.",
          "The field is added to the database table schema, but it does not automatically appear on the default List view columns layout until manually configured via List Layout configuration options.",
          "The List view layout crashes until cache records are manually cleared.",
          "The platform hides all other columns until the new field contains data values."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q61",
        "type": "mcq",
        "text": "Using Custom UI test step in Automated Test Framework, which of the following is NOT a testable page component?",
        "options": [
          "Standard form fields and inputs",
          "Custom standalone text areas and button classes",
          "Native Canvas-based third-party heavy 3D game execution assets",
          "Simple alert popups and checkboxes"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q62",
        "type": "msq",
        "text": "What does Application Scoping provide? (Choose two.)",
        "options": [
          "Clear namespace boundaries that protect application configuration records and processing files from unexpected degradation by cross-scope code adjustments.",
          "Ability to completely hide source code layers from root instance system administrators (admin).",
          "Clear paths to track, upgrade, or safely uninstall an application bundle from an environment cleanly.",
          "Automatic acceleration of network connection speed parameters globally."
        ],
        "correctAnswers": [
          0,
          2
        ]
      },
      {
        "id": "q63",
        "type": "mcq",
        "text": "Which of the following can be an external data source for a ServiceNow application?",
        "options": [
          "REST or SOAP Web Service endpoints",
          "CSV, XML, or Excel spreadsheets hosted on an external SFTP server",
          "A direct JDBC database connection link string targeting an external database management system",
          "All of the choices can function as external data sources"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q64",
        "type": "mcq",
        "text": "What is the ServiceNow Application Repository?",
        "options": [
          "An open-source, public server directory where developers share custom themes.",
          "A secure, centralized platform service provided to enterprise accounts to host, publish, and cleanly manage version-controlled custom scoped applications for deployment across all internal business instances.",
          "A localized storage folder located on a developer's desktop machine.",
          "A backup hardware partition inside ServiceNow corporate data hubs."
        ],
        "correctAnswers": [
          1
        ]
      }
    ]
  },
  {
    "id": "cad-final-1",
    "title": "CAD Final Exam Updated",
    "questions": [
      {
        "id": "q1",
        "type": "msq",
        "text": "Identify the script that always execute on server side",
        "options": [
          "Business Rule",
          "Scheduled jobs",
          "UI actions",
          "Script actions"
        ],
        "correctAnswers": [
          0,
          1,
          3
        ]
      },
      {
        "id": "q2",
        "type": "mcq",
        "text": "Which one of the following is the fastest way to create and configure a Record Producer?",
        "options": [
          "Create a Catalog Category, open the category, and select the Add New Record Producer button",
          "Use the Record Producer module then add and configure all variables manually",
          "Open the table in the Table records and select the Add to Service Catalog Related Link",
          "Open the table\u2019s form, right-click on the form header, and select the Create Record Producer menu item."
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q3",
        "type": "mcq",
        "text": "Which one of the following is the baseline behavior of a table in a privately-scoped application?",
        "options": [
          "The table and its data are not accessible using web services",
          "Any Business Rule can read, write, delete, and update from the table",
          "Only artifacts in the table\u2019s application can read from the table",
          "All application scopes can read from the table"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q4",
        "type": "mcq",
        "text": "When configuring a module, what does the Override application menu roles configuration option do?",
        "options": [
          "Users with the module role but without access to the application menu access the module",
          "Self-Service users can access the module even though they do not have roles",
          "Admin is given access to the module even if Access Controls would ordinarily prevent access",
          "Users with access to the application menu can see the module even if they don\u2019t have the module role"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q5",
        "type": "msq",
        "text": "Which of the following features are available to Global applications? (Choose two.)",
        "options": [
          "Automated Test Framework",
          "Source Control",
          "Delegated Development",
          "Flow Designer"
        ],
        "correctAnswers": [
          0,
          3
        ]
      },
      {
        "id": "q6",
        "type": "mcq",
        "text": "What is a Module?",
        "options": [
          "The functionality within an application menu such as opening a page in the content frame or a separate tab or window",
          "A group of menus, or pages, providing related information and functionality to end-users",
          "A way of helping users quickly access information and services by filtering the items in the Application Navigator",
          "A web-based way of providing software to end-users"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q7",
        "type": "mcq",
        "text": "Identify the INCORRECT statement about DELEGATED DEVELOPMENT in servicenow",
        "options": [
          "Administrators can grant non-admin users the ability to develop global applications",
          "Administrators can specify which application file types the developer can access",
          "Administrators can grant the developer access to script fields",
          "Administrators can grant the developer access to security records"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q8",
        "type": "mcq",
        "text": "Here is the Business Rule script template: This type of JavaScript function is known as:",
        "options": [
          "Constructor",
          "Scoped",
          "Anonymous",
          "Self-invoking"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q9",
        "type": "mcq",
        "text": "What are some of the benefits of extending an existing table such as the Task table when creating a new application?",
        "options": [
          "You can repurpose existing fields by simply changing the label.",
          "Use existing fields with no modifications.",
          "Existing logic from the parent table will be automatically applied to the new table.",
          "All of the parent table records are copied to the new table.",
          "a,b,c,d",
          "a and b",
          "b and c",
          "A, b and c"
        ],
        "correctAnswers": [
          7
        ]
      },
      {
        "id": "q10",
        "type": "mcq",
        "text": "Which method call returns true only if the currently logged in user has the catalog_admin role and in no other case?",
        "options": [
          "g_user.hasRole(\u2018catalog_admin\u2019)",
          "g_user.hasRoleExactly(\u2018catalog_admin\u2019)",
          "g_user.hasRoleOnly(\u2018catalog_admin\u2019)",
          "g_user.hasRoleFromList(\u2018catalog_admin\u2019)"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q11",
        "type": "mcq",
        "text": "How must Application Access be configured to prevent all other private application scopes from creating configuration records on an application\u2019s data tables?",
        "options": [
          "You must create Access Controls to prevent all other application scopes from creating configuration records on an application\u2019s data tables rather than using Application Access",
          "Set the Accessible from field value to All application scopes and de-select the Can create option",
          "Set the Accessible from field value to This application scope only and de-select the Allow access to this table via web services option",
          "Set the Accessible from field value to This application scope only"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q12",
        "type": "mcq",
        "text": "It is best practice to define the business requirements and the process(es) an application will manage as part of the application development plan. What are some of the considerations to document as part of the business process?",
        "options": [
          "Business problem, data input/output, users/stakeholders, and process steps",
          "Business problem, data input/output, project schedule, and process steps",
          "Business problem, data input/output, users/stakeholders, and database capacity",
          "Business problem, users/stakeholders, available licenses, and database capacity"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q13",
        "type": "mcq",
        "text": "To see what scripts, reports, and other application artifacts will be in a published application:",
        "options": [
          "Enter the name of the Application in the Global search field",
          "Open the list of Update Sets for the instance",
          "Examine the Application Files Related List in the application to be published",
          "Open the artifact records individually to verify the value in the Application field"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q14",
        "type": "mcq",
        "text": "Application developers configure ServiceNow using industry standard javascript to",
        "options": [
          "Enable the right-click to edit the context menus on application in the navigator",
          "Extend and add functionality",
          "Customize the organization\u2019s company logo and banner text",
          "Configure the outgoing email display name"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q15",
        "type": "msq",
        "text": "Which of the following are configured in an email notification?",
        "options": [
          "Who will receive the notification",
          "What content will be in notification",
          "When to send the notification",
          "How to send the notification"
        ],
        "correctAnswers": [
          0,
          1,
          2
        ]
      },
      {
        "id": "q16",
        "type": "mcq",
        "text": "Which of the following CANNOT be debugged using Field Watcher?",
        "options": [
          "Business Rules",
          "Script Includes",
          "Client Scripts",
          "Access controls"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q17",
        "type": "msq",
        "text": "Which of the following is not supported by Flow Designer?",
        "options": [
          "Call a subflow from a flow",
          "Test a flow with rollback",
          "Use Delegated Developer",
          "Run a flow from a metricBase trigger",
          "Automated test framework"
        ],
        "correctAnswers": [
          1,
          4
        ]
      },
      {
        "id": "q18",
        "type": "mcq",
        "text": "Which of the following statements does NOT apply when extending an existing table?",
        "options": [
          "The parent table\u2019s Access Controls are evaluated when determining access to the new table\u2019s records and fields",
          "The new table inherits the functionality built into the parent table",
          "The new table inherits all of the fields from the parent table",
          "You must script and configure all required behaviors"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q19",
        "type": "msq",
        "text": "Which of the following are true for reports in ServiceNow? (Choose three.)",
        "options": [
          "Any user can see any report shared with them.",
          "Can be a graphical representation of data.",
          "All users can generate reports on any table.",
          "Can be run on demand by authorized users.",
          "Can be scheduled to be run and distributed by email."
        ],
        "correctAnswers": [
          1,
          3,
          4
        ]
      },
      {
        "id": "q20",
        "type": "mcq",
        "text": "Which of the following is NOT a trigger type in Flow Designer?",
        "options": [
          "Outbound Email",
          "Application",
          "Record",
          "Schedule"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q21",
        "type": "mcq",
        "text": "One of the uses of the ServiceNow REST API Explorer is:",
        "options": [
          "Practice using REST to interact with public data providers",
          "Find resources on the web for learning about REST",
          "Convert SOAP Message functions to REST methods",
          "Create sample code for sending REST requests to ServiceNow"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q22",
        "type": "mcq",
        "text": "Which platform feature can be used to determine the relationship between a field In an import set table to a field in an existing servicenow table",
        "options": [
          "Business Service Management Map",
          "Transform map",
          "Data Sources",
          "CI Relationship builder"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q23",
        "type": "mcq",
        "text": "When configuring an Access Control which has no condition or script, which one of the following statements is NOT true?",
        "options": [
          "table.* will grant access to every field in a record",
          "table.None will grant access to every record on the table",
          "table.field will grant access to a specific field in a record",
          "table.id will grant access to a specific record on the table"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q24",
        "type": "mcq",
        "text": "Which source control operation is available from BOTH Studio and the Git Repository?",
        "options": [
          "Create Branch",
          "Apply Remote Changes",
          "Stash Local Changes",
          "Edit Repository Configurations"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q25",
        "type": "mcq",
        "text": "When creating new application files in a scoped application, cross scope access is turned on by default in which of the following?",
        "options": [
          "REST messages",
          "Table",
          "Script Include",
          "Workflow"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q26",
        "type": "mcq",
        "text": "Which one of the following is true?",
        "options": [
          "A UI Policy\u2019s Actions execute before the UI Policy\u2019s Scripts",
          "The execution order for a UI Policy\u2019s Scripts and Actions is determined at runtime",
          "A UI Policy\u2019s Scripts execute before the UI Policy\u2019s Actions",
          "A UI Policy\u2019s Actions and Scripts execute at the same time"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q27",
        "type": "mcq",
        "text": "When evaluating Access Controls, ServiceNow searches and evaluates:",
        "options": [
          "Only for matches on the current table",
          "Only for matches on the current field",
          "From the most specific match to the most generic match",
          "From the most generic match to the most specific match"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q28",
        "type": "mcq",
        "text": "Which Report Type(s) can be created by right-clicking on a column header in a table\u2019s list?",
        "options": [
          "Bar Chart, Pie Chart, Histogram, and Line",
          "Bar Chart",
          "Bar Chart, Pie Chart, and Histogram",
          "Bar Chart and Pie Chart"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q29",
        "type": "mcq",
        "text": "When working in the Form Designer, configuring the label of a field in a child table changes the label on which table(s)?",
        "options": [
          "base table",
          "child table",
          "parent table",
          "all tables."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q30",
        "type": "mcq",
        "text": "In an Email Notification, which one of the following is NOT true for the Weight field?",
        "options": [
          "Only Notifications with the highest weight for the same record and recipients are sent",
          "A Weight value of zero means that no email should be sent",
          "The Weight value defaults to zero",
          "A Weight value of zero means the Notification is always sent when the Notification When to send criteria is met"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q31",
        "type": "mcq",
        "text": "Which of the following methods are useful in Access Control scripts?",
        "options": [
          "g_user.hasRole() and current.isNewRecord()",
          "gs.hasRole() and current.isNewRecord()",
          "g_user.hasRole() and current.isNew()",
          "gs.hasRole() and current.isNew()"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q32",
        "type": "mcq",
        "text": "Modules must have a Link type. Which one of the following is a list of Link types?",
        "options": [
          "List of Records, Separator, Catalog Type, Roles",
          "Assessment, List of Records, Separator, Timeline Page",
          "List of Records, Content Page, Order, URL (from arguments:)",
          "Assessment, List of Records, Content Page, Roles"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q33",
        "type": "mcq",
        "text": "Which of the following is part of client side scripting API",
        "options": [
          "workflow.scratchpad",
          "GlideUser Object (G_user)",
          "Current and previous objects",
          "GlideSystem Object(gs)"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q34",
        "type": "mcq",
        "text": "Which objects can you use in a Scheduled Script Execution (Scheduled Job) script?",
        "options": [
          "GlideRecord and current",
          "GlideUser and GlideRecord",
          "GlideSystem and GlideRecord",
          "GlideSystem and current"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q35",
        "type": "mcq",
        "text": "Which one of the following is true for GlideUser(g_user) methods?",
        "options": [
          "Can be used in Client Scripts and Ui Policies only",
          "Can be used in Business Rules only",
          "Can be used in Client scripts, Ui Policies and Ui Actions",
          "Can be used in Business Rules and Script Includes"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q36",
        "type": "mcq",
        "text": "Which of the following statements is true for the Form Designer?",
        "options": [
          "To add a field to the form layout, drag the field from the Fields tab to the desired destination on the form.",
          "To create a new field on a form\u2019s table, drag the appropriate data type from the Field Types tab to the form and then configure the new field.",
          "To remove a field from the form layout, hover over the field to enable the Action buttons, and select the Delete (X) button.",
          "To add a section to the form layout, drag it from the Field Types tab to the desired destination on the form.",
          "a, b, c, and d",
          "b, c, and d",
          "a, b, and d",
          "a, b, and c"
        ],
        "correctAnswers": [
          7
        ]
      },
      {
        "id": "q37",
        "type": "mcq",
        "text": "Which of the following methods prints a message on a blue background to the top of the current form by default?",
        "options": [
          "g_form.addInfoMsg()",
          "g_form.addInfoMessage()",
          "g_form.showFieldMessage()",
          "g_form.showFieldMsg()"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q38",
        "type": "mcq",
        "text": "There is a basic strategy when creating a Utils Script Include. Identify the step that does not belong.",
        "options": [
          "Identify the table",
          "Script the function(s)",
          "Create a class",
          "Create a prototype object from the new class"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q39",
        "type": "mcq",
        "text": "In a Business Rule, which one of the following returns true if the currently logged in user has the admin role?",
        "options": [
          "g_form.hasRoleExactly(\u2018admin\u2019)",
          "gs.hasRole(\u2018admin\u2019)",
          "g_form.hasRole(\u2018admin\u2019)",
          "g_form.hasRole(\u2018admin\u2019)"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q40",
        "type": "mcq",
        "text": "When a ServiceNow instance requests information from a web service, ServiceNow is the web service:",
        "options": [
          "Publisher",
          "Specialist",
          "Provider",
          "Consumer"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q41",
        "type": "mcq",
        "text": "Which of the following objects does a Display Business Rule NOT have access to?",
        "options": [
          "previous",
          "GlideSystem",
          "g_scratchpad",
          "current"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q42",
        "type": "mcq",
        "text": "Which one of the following is NOT a method used for logging messages in a server-side script for a privately-scoped application?",
        "options": [
          "gs.log()",
          "gs.error()",
          "gs.warn()",
          "gs.debug()"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q43",
        "type": "mcq",
        "text": "What syntax is used in a Record Producer script to access values from Record Producer form fields?",
        "options": [
          "producer.field_name",
          "producer.variable_name",
          "current.variable_name",
          "current.field_name"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q44",
        "type": "mcq",
        "text": "Which one of the following is true for a Script Include with a Protection Policy value of Protected?",
        "options": [
          "Any user with the protected_edit role can see and edit the Script Include",
          "The Protection policy option can only be enabled by a user with the admin role",
          "The Protection Policy is applied only if the glide.app.apply_protection system property value is true",
          "The Protection Policy is applied only if the application is downloaded from the ServiceNow App store"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q45",
        "type": "mcq",
        "text": "Which one of the following is true regarding Application Scope?",
        "options": [
          "All applications are automatically part of the Global scope",
          "Applications downloaded from 3rd party ServiceNow application developers cannot have naming conflicts",
          "Any developer can edit any application",
          "Developers can choose the prefix for a scope\u2019s namespace"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q46",
        "type": "mcq",
        "text": "Which objects can be used in inbound action scripts?",
        "options": [
          "Current and event",
          "Current and email",
          "Current and producer",
          "Current and previous"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q47",
        "type": "mcq",
        "text": "Which Application Access configuration field(s) are NOT available if the Can read configuration field is NOT selected?",
        "options": [
          "All access to this table via web services",
          "Can create, Can update, and Can delete",
          "Can read does not affect the availability of other Application Access fields",
          "Allow configuration"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q48",
        "type": "mcq",
        "text": "Which one of the following client side script apply to Record Producers",
        "options": [
          "Catalog Client scripts and catalog UI Policies",
          "Ui scripts and Ui actions",
          "UI scripts and Record producer scripts",
          "Client scripts and Ui Policies"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q49",
        "type": "mcq",
        "text": "From the list below, identify one reason an application might NOT be a good fit with ServiceNow. The application:",
        "options": [
          "Needs workflow to manage processes",
          "Requires \"as-is\" use of low-level programming libraries",
          "Requires reporting capabilities",
          "Uses forms extensively to interact with data"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q50",
        "type": "mcq",
        "text": "Which one of the following is NOT a UI Action type?",
        "options": [
          "List choice",
          "Form button",
          "List banner button",
          "Form choice"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q51",
        "type": "mcq",
        "text": "Which one of the following is NOT the purpose of application scoping?",
        "options": [
          "Provide a relationship between application artifacts",
          "Provide a way of tracking the user who developed an application",
          "Provide a namespace (prefix and scope name) to prevent cross application name collisions",
          "Provide controls for how scripts from another scope can alter tables in a scoped application"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q52",
        "type": "mcq",
        "text": "Which one of the following is true for a table with the \"Allow configuration\" Application Access option selected?",
        "options": [
          "Only the in scope application\u2019s scripts can create Business Rules for the table",
          "Any user with the application\u2019s user role can modify the application\u2019s scripts",
          "Out of scope applications can create Business Rules for the table",
          "Out of scope applications can add new tables to the scoped application"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q53",
        "type": "mcq",
        "text": "When configuring the content of an Email Notification, which syntax should be used to reference the properties of an event triggering the Notification?@",
        "options": [
          "${event.<property name>}",
          "${current.<property name>}",
          "${property name>.getDisplayValue()}",
          "${gs.<property name>}"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q54",
        "type": "mcq",
        "text": "A scoped application containing Flow Designer content dedicated to a particular application is called a(n):",
        "options": [
          "Spoke",
          "Bundle",
          "Action Way",
          "Flow"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q55",
        "type": "mcq",
        "text": "The source control operation used to store local changes on an instance for later application is called",
        "options": [
          "Tag",
          "Stash",
          "Update Set",
          "Branch"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q56",
        "type": "mcq",
        "text": "Which one of the following is NOT required to link a ServiceNow application to a Git repository?",
        "options": [
          "Password",
          "URL",
          "User name",
          "Application name"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q57",
        "type": "mcq",
        "text": "When configuring a REST Message, the Endpoint is:",
        "options": [
          "The commands to the REST script to stop execution",
          "The URI of the data to be accessed, queried, or modified",
          "Information about the format of the returned data",
          "The response from the provider indicating there is no data to send back"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q58",
        "type": "msq",
        "text": "Which role grants access to source control repository operations such as importing applications from source control or linking an application to source control?",
        "options": [
          "Admin",
          "Source_control",
          "Git_admin",
          "Source_comtrol_admin"
        ],
        "correctAnswers": [
          0,
          1
        ]
      },
      {
        "id": "q59",
        "type": "mcq",
        "text": "Which of the following is not a debugging strategy for client-side scripts?",
        "options": [
          "g_form.addInfoMessage()",
          "Field watcher",
          "jslog()",
          "gs.log()"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q60",
        "type": "mcq",
        "text": "If the Create module field is selected when creating a table, what is the new module\u2019s default behavior?",
        "options": [
          "Open an empty form so new records can be created",
          "Open a link to a wiki article with instructions on how to customize the behavior of the new module",
          "Display an empty homepage for the application",
          "Display a list of all records from the table"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q61",
        "type": "mcq",
        "text": "How many application menus can an application have?",
        "options": [
          "3, one for an application\u2019s user modules, one for an application\u2019s administrator modules, and one for the ServiceNow administrator\u2019s modules",
          "As many as the application design requires",
          "2, one for an application\u2019s user modules and one for an application\u2019s administrator modules",
          "1, which is used for all application modules"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q62",
        "type": "mcq",
        "text": "Creating a user via ATF step for testing roles and groups is",
        "options": [
          "Create a user",
          "Create a role",
          "Create a group",
          "Impersonate"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q63",
        "type": "mcq",
        "text": "What is the Workflow context?",
        "options": [
          "The business reason or process for which a workflow is designed",
          "The table for which a workflow is defined plus any condition such as \u201cActive 1\u201d",
          "It is checked-out workflow which is being edited",
          "It is generated firm a workflow version , executes and follows transits"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q64",
        "type": "mcq",
        "text": "Which one of the following is not true for modules?",
        "options": [
          "Every module must be associated with tables",
          "Modules open content pages",
          "Access to modules is controlled with roles",
          "Every module must be part of an application menu"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q65",
        "type": "mcq",
        "text": "What information does Debug Business Rules(details) show that debug Business rules does not?",
        "options": [
          "The must of the business rule evaluation",
          "Old and New values for field values changed by business rules",
          "Debugging information for lists as well as forms",
          "The time at which the business rule executed including milliseconds"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q66",
        "type": "mcq",
        "text": "Which steps are used in business rules without scripts?",
        "options": [
          "Set field name and enter messages",
          "Set field name and generate event",
          "Set field name and select system log",
          "Set field name and query into database"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q67",
        "type": "msq",
        "text": "What are the benefits of storing the majority of an application in script?",
        "options": [
          "Runs fast",
          "Only run when called",
          "The script logic is hidden",
          "Changes to application logic made at single place"
        ],
        "correctAnswers": [
          1,
          2,
          3
        ]
      },
      {
        "id": "q68",
        "type": "msq",
        "text": "When debugging email notification, what must you check on a user record?",
        "options": [
          "The value in the notification field must be set to enabled",
          "The user must not be locked out",
          "The first name and last name fields must have values",
          "Active must be true",
          "The email field must have a value"
        ],
        "correctAnswers": [
          0,
          3,
          4
        ]
      },
      {
        "id": "q69",
        "type": "mcq",
        "text": "What are application files in a serviceNow application?",
        "options": [
          "An XML export of an application\u2019s table records",
          "Servicenow artifacts comprising an application",
          "CSV files containing data imported into an application",
          "XML exports of an application\u2019s update set"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q70",
        "type": "msq",
        "text": "Which of the following are features of the ServiceNow integration with a git repository?",
        "options": [
          "Pull or commit individual application files",
          "Create tags to permanently link to a version of an application",
          "Import application files from Git repository",
          "Commit all local changes for an application to the Git repository"
        ],
        "correctAnswers": [
          1,
          2,
          3
        ]
      },
      {
        "id": "q71",
        "type": "msq",
        "text": "Which of the following is true about script Include?",
        "options": [
          "Only one function can be stored in a classless script include",
          "A centralized location  for reusable functions",
          "A class-less script is callable from client side",
          "Most are called from client scripts"
        ],
        "correctAnswers": [
          0,
          1
        ]
      },
      {
        "id": "q72",
        "type": "msq",
        "text": "Identify characteristics of a Record Producer(choose 3)@",
        "options": [
          "You can script behaviors of fields in user interface",
          "All records created using this strategy are inserted into requested item",
          "They must be scripted",
          "Each field prompts the user with a question rather than a field label",
          "Graphics can be include on the user interface"
        ],
        "correctAnswers": [
          0,
          3,
          4
        ]
      },
      {
        "id": "q73",
        "type": "mcq",
        "text": "Which of the following is not a way to install an application on ServiceNow instance?",
        "options": [
          "Select the copy button on application record",
          "Download and install a 3rd party application from service Now store",
          "Download and install an application from service Now share web site",
          "Install an application from application repository"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q74",
        "type": "mcq",
        "text": "True about application picker and application scope",
        "options": [
          "Select a global in application picker sets the application scope to incident",
          "Select an application from the appliction picker sets the application scope"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q75",
        "type": "mcq",
        "text": "Which of the following is not a caller access field option?",
        "options": [
          "Caller tracking",
          "Caller restriction",
          "Caller permission",
          "none"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q76",
        "type": "mcq",
        "text": "Which of the following is true about deleting field from table?",
        "options": [
          "User defined non inherited field can be deleted",
          "Any field on the table can be deleted",
          "Table record is deleted when a field is deleted",
          "Inherited field can be deleted"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q77",
        "type": "mcq",
        "text": "In servicenow studio once an application is linked to source control if default branch is set. What is the default value of it?",
        "options": [
          "Master",
          "sn_instance/<instance_name>",
          "sn_instance/master",
          "<instance-name>"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q78",
        "type": "mcq",
        "text": "Modified client script APIs",
        "options": [
          "GlideAjax",
          "g_form",
          "GlideDialogWindow()",
          "All"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q79",
        "type": "msq",
        "text": "Notifications are sent out by the ---------------- to the reviewers group when",
        "options": [
          "A push requires code review",
          "A user cancels a push"
        ],
        "correctAnswers": [
          0,
          1
        ]
      },
      {
        "id": "q80",
        "type": "mcq",
        "text": "A table X is created with 3 fields >>> x3 only (Same as 83)",
        "options": [],
        "correctAnswers": []
      },
      {
        "id": "q81",
        "type": "msq",
        "text": "Why create custom application?",
        "options": [
          "To replace outdated, inadequate custom business application and processes",
          "To extend service delivery and management to all enterprise departments",
          "To extend the value of servicenow"
        ],
        "correctAnswers": [
          0,
          1,
          2
        ]
      },
      {
        "id": "q82",
        "type": "mcq",
        "text": "Table.None -> Admin and ITIL Table.* -> Admin Table.U_field_3 -> ITIL What ITIL can see? >>>>> Field 3 only Same as Qn. 80",
        "options": [],
        "correctAnswers": []
      },
      {
        "id": "q83",
        "type": "msq",
        "text": "Which option available feature in studio?",
        "options": [
          "Search control",
          "Push to source control"
        ],
        "correctAnswers": [
          0,
          1
        ]
      },
      {
        "id": "q84",
        "type": "msq",
        "text": "Service now can export the data of file types?",
        "options": [
          "Excel",
          "CSV",
          "REST",
          "SOAP API data"
        ],
        "correctAnswers": [
          0,
          1,
          2,
          3
        ]
      },
      {
        "id": "q85",
        "type": "mcq",
        "text": "Method used for sysId >>> gs.getUserId()",
        "options": [],
        "correctAnswers": []
      },
      {
        "id": "q86",
        "type": "mcq",
        "text": "Method used for system property >>> gs.getProperty()",
        "options": [],
        "correctAnswers": []
      },
      {
        "id": "q87",
        "type": "mcq",
        "text": "Task table is  >>>> Parent table, Base table",
        "options": [],
        "correctAnswers": []
      },
      {
        "id": "q88",
        "type": "mcq",
        "text": "Which of the following is not a way for data to be entered into servicenow application",
        "options": [
          "Java package call"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q89",
        "type": "msq",
        "text": "Table creation option",
        "options": [
          "Extend the table",
          "Make From scratch",
          "Upload spreadsheet"
        ],
        "correctAnswers": [
          0,
          1,
          2
        ]
      },
      {
        "id": "q90",
        "type": "mcq",
        "text": "Which of the following method creates response body in resource script",
        "options": [
          "setBody"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q91",
        "type": "mcq",
        "text": "When selecting data type for a field that will be displayed on the form which of the following statement is not correct?",
        "options": [
          "Use the data type to enter the data and time of the day"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q92",
        "type": "mcq",
        "text": "Available activities are displayed in which tab in workflow editor pallette?",
        "options": [
          "Custom, core, packs"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q93",
        "type": "mcq",
        "text": "Using update set can we access for medication in SDLC artifacts? Ans \u2013true",
        "options": [],
        "correctAnswers": []
      },
      {
        "id": "q94",
        "type": "mcq",
        "text": "Record producer directly added to mobile catalog? Ans \u2013false",
        "options": [],
        "correctAnswers": []
      },
      {
        "id": "q95",
        "type": "mcq",
        "text": "which of the following is correct? ANS: get( ), _query( ), query( )",
        "options": [],
        "correctAnswers": []
      },
      {
        "id": "q96",
        "type": "mcq",
        "text": "In SOAP message, which syntax indicates a variable when the function is called \u2013",
        "options": [
          "ANS: ${variable_name}"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q97",
        "type": "mcq",
        "text": "What is the best UX format to use for LISTS & Forms",
        "options": [
          "Forms",
          "Lists",
          "Classic",
          "Standard"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q98",
        "type": "mcq",
        "text": "Which of the following is a benefit of creating an application properties page for each application you develop? application\u2019s behavior without modifying application artifacts",
        "options": [
          "Ans. Application properties allow a developer or admin to make changes to an"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q99",
        "type": "mcq",
        "text": "Which is not an example of when an application might use Scheduled script execution?",
        "options": [
          "Ans. The application needs to run a client side script at the same time everyday"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q100",
        "type": "mcq",
        "text": "For application, there is a configuration option called \u201cAllow Access to the table via web services\u201d, which is true? permissions to access the table\u2019s records",
        "options": [
          "Ans. The users performing the query via web services which have the correct"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q101",
        "type": "mcq",
        "text": "Which is true for below : g_user.hasRole(\u2018x_my_app_user\u2019) The method returns true only if the logged user has the \u2018x_my_app_user\u2019 role",
        "options": [
          "Ans."
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q102",
        "type": "mcq",
        "text": "Which one of the following database operations cannot be controlled with Application? Query",
        "options": [
          "Ans ."
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q103",
        "type": "mcq",
        "text": "When creating an application through Guided Application Creator,which is not true?",
        "options": [
          "Extend a table",
          "Create table from template",
          "Upload spreadsheet",
          "Create table from scratch"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q104",
        "type": "mcq",
        "text": "How does ServiceNow match inbound email to existing records Watermark",
        "options": [
          "Ans."
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q105",
        "type": "mcq",
        "text": "Which table stores the tacking of user access to restricted applications-> Ans. Restricted Call access Table",
        "options": [],
        "correctAnswers": []
      },
      {
        "id": "q106",
        "type": "mcq",
        "text": "What is used to guide you when creating an application in initial stage.",
        "options": [
          "Guided Application Tour    b) Guided App creator    c) Studio"
        ],
        "correctAnswers": []
      },
      {
        "id": "q107",
        "type": "mcq",
        "text": "What are features of g_scratchpad? (Any Two)",
        "options": [
          "Used to pass value from Server Side to client side",
          "Not available in mobile platform",
          "Has built in constructor & class",
          "Has default property to pass value from client side"
        ],
        "correctAnswers": []
      },
      {
        "id": "q108",
        "type": "mcq",
        "text": "Which is not true for Flow designer?",
        "options": [
          "Can be called from sub flow      b) Can be used as \"Run as\"    c) Can be used in stages",
          "Can be used from catalog item"
        ],
        "correctAnswers": []
      },
      {
        "id": "q109",
        "type": "mcq",
        "text": "what is true for GAC",
        "options": [
          "Welcome screen appears   b)scope is global by default c)scope changes to scoped application"
        ],
        "correctAnswers": []
      }
    ]
  },
  {
    "id": "set_1",
    "title": "Set 1",
    "description": "60 Unique Questions",
    "questions": [
      {
        "id": "q1",
        "type": "msq",
        "text": "Which objects can be used in Inbound Action scripts? (Select 3)",
        "options": [
          "Event",
          "Producer",
          "Email",
          "Current",
          "Previous"
        ],
        "correctAnswers": [
          0,
          2,
          3
        ]
      },
      {
        "id": "q2",
        "type": "mcq",
        "text": "Which one of the following is NOT a UI Action type?",
        "options": [
          "Form choice",
          "Form button",
          "List banner button",
          "List choice"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q3",
        "type": "mcq",
        "text": "Which Report Type(s) can be created by right-clicking on a column header in a table's list?",
        "options": [
          "Bar Chart",
          "Bar Chart, Pie Chart, and Histogram",
          "Bar Chart, Pie Chart, Histogram, and Line",
          "Bar Chart and Pie Chart"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q4",
        "type": "mcq",
        "text": "From the list below, identify one reason an application might NOT be a good fit with ServiceNow.",
        "options": [
          "Requires reporting capabilities",
          "Uses forms extensively to interact with data",
          "Requires \"as-is\" use of low-level programming libraries",
          "Needs workflow to manage processes"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q5",
        "type": "msq",
        "text": "What are some of the benefits of extending an existing table such as the Task table when creating a new application? (Select 3)",
        "options": [
          "You can repurpose existing fields by simply changing the label.",
          "Use existing fields with no modifications.",
          "Existing logic from the parent table will be automatically applied to the new table.",
          "All of the parent table records are copied to the new table."
        ],
        "correctAnswers": [
          0,
          1,
          2
        ]
      },
      {
        "id": "q6",
        "type": "mcq",
        "text": "Which one of the following is true for GlideUser (g_user) methods?",
        "options": [
          "Can be used in Business Rules, and Scripts Includes",
          "Can be used in Business Rules only",
          "Can be used in Client Scripts, UI Policies, and UI Actions",
          "Can be used in Client Scripts and UI Policies only"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q7",
        "type": "mcq",
        "text": "What is the maximum number of test cases that can be added to a suite in ATF?",
        "options": [
          "The limit depends on the type of application - whether it is in global scope or custom scope",
          "The limit depends on the ServiceNow instance version",
          "There is no such limit. You can have one suite with many test cases.",
          "The limit depends on the type of application - whether it is in global scope or custom scope and ServiceNow instance version"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q8",
        "type": "msq",
        "text": "Which of the following are true for reports in ServiceNow? (Select 3)",
        "options": [
          "Any user can see any report shared with them",
          "All users can generate reports on any table.",
          "Can be a graphical representation of data.",
          "Can be scheduled to be run and distributed by email.",
          "Can be run on demand by authorized users."
        ],
        "correctAnswers": [
          2,
          3,
          4
        ]
      },
      {
        "id": "q9",
        "type": "mcq",
        "text": "What is a Module?",
        "options": [
          "A way of helping users quickly access information and services by filtering the items in the Application Navigator",
          "A group of menus, or pages, providing related information and functionality to end-users",
          "The functionality within an application menu such as opening a page in the content frame or a separate tab or window",
          "A web-based way of providing software to end-users"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q10",
        "type": "msq",
        "text": "Which of the following statements is true for the Form Designer? (Select 3)",
        "options": [
          "To add a field to the form layout, drag the field from the Fields tab to the desired destination on the form.",
          "To remove a field from the form layout, hover over the field to enable the Action buttons, and select the Delete (X) button.",
          "To add a section to the form layout, drag it from the Field Types tab to the desired destination on the form.",
          "To create a new field on a form's table, drag the appropriate data type from the Field Types tab to the form and then configure the new field."
        ],
        "correctAnswers": [
          0,
          1,
          3
        ]
      },
      {
        "id": "q11",
        "type": "mcq",
        "text": "When creating new application files in a scoped application, cross scope access is turned on by default in which of the following?",
        "options": [
          "Table",
          "Workflow",
          "Script Include",
          "REST messages"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q12",
        "type": "mcq",
        "text": "Which one of the following is true regarding Application Scope?",
        "options": [
          "All applications are automatically part of the Global scope",
          "Any developer can edit any application",
          "Applications downloaded from 3rd party ServiceNow application developers cannot have naming conflicts",
          "Developers can choose the prefix for a scope's namespace"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q13",
        "type": "mcq",
        "text": "Which of the following methods prints a message on a blue background to the top of the current form by default?",
        "options": [
          "g_form.showFieldMessage()",
          "g_form.showFieldMsg()",
          "g_form.addInfoMessage()",
          "g_form.addInfoMsg()"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q14",
        "type": "mcq",
        "text": "Which one of the following is part of the client-side scripting API?",
        "options": [
          "GlideSystem object (gs)",
          "Current and previous objects",
          "GlideUser object (g_user)",
          "Workflow.scratchpad"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q15",
        "type": "mcq",
        "text": "Which one of the following is true for a Script Include with a Protection Policy value of Protected?",
        "options": [
          "The Protection policy option can only be enabled by a user with the admin role",
          "The Protection Policy is applied only if the application is downloaded from the ServiceNow App Store",
          "Any user with the protected_edit role can see and edit the Script Include",
          "The Protection Policy is applied only if the glide.app.apply_protection system property value is true"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q16",
        "type": "mcq",
        "text": "Which method call in client side returns true only if the currently logged in user has the catalog_admin role and in no other case?",
        "options": [
          "g_user.hasRoleFromList('catalog_admin')",
          "g_user.hasRole('catalog_admin')",
          "g_user.hasRoleOnly('catalog_admin')",
          "g_user.hasRoleExactly('catalog_admin')"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q17",
        "type": "mcq",
        "text": "One of the uses of the ServiceNow REST API Explorer is:",
        "options": [
          "Practice using REST to interact with public data providers",
          "Find resources on the web for learning about REST",
          "Convert SOAP Message functions to REST methods",
          "Create sample code for sending REST requests to ServiceNow"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q18",
        "type": "mcq",
        "text": "Which one of the following is the fastest way to create and configure a Record Producer?",
        "options": [
          "Open the table's form, right-click on the form header, and select the Create Record Producer menu item",
          "Use the Record Producer module then add and configure all variables manually",
          "Open the table in the Table records and select the Add to Service Catalog Related Link",
          "Create a Catalog Category, open the category, and select the Add New Record Producer button"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q19",
        "type": "mcq",
        "text": "When configuring a REST Message, the Endpoint is:",
        "options": [
          "The URI of the data to be accessed, queried, or modified",
          "The response from the provider indicating there is no data to send back",
          "The commands to the REST script to stop execution",
          "Information about the format of the returned data"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q20",
        "type": "mcq",
        "text": "The source control operation used to store local changes on an instance for later application is called a(n):",
        "options": [
          "Update set",
          "Branch",
          "Stash",
          "Tag"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q21",
        "type": "mcq",
        "text": "How to see what scripts, reports, and other application artifacts will be present in a published application:",
        "options": [
          "Open the list of Update Sets for the instance",
          "Examine the Application Files Related List in the application to be published",
          "Open the artifact records individually to verify the value in the Application field",
          "Enter the name of the Application in the Global search field"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q22",
        "type": "mcq",
        "text": "Identify the incorrect statement about Delegated Development in ServiceNow.",
        "options": [
          "Administrators can specify which application file types the developer can access.",
          "Administrators can grant non-admin users the ability to develop global applications.",
          "Administrators can grant the developer access to script fields.",
          "Administrators can grant the developer access to security records."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q23",
        "type": "mcq",
        "text": "What are some of the considerations to document as part of the business process?",
        "options": [
          "Business problem, data input/output, users/stakeholders, and process steps",
          "Business problem, data input/output, users/stakeholders, and database capacity",
          "Business problem, users/stakeholders, available licenses, and database capacity",
          "Business problem, data input/output, project schedule, and process steps"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q24",
        "type": "msq",
        "text": "Which of the following features are available to Global applications? (Select 3)",
        "options": [
          "Automated Test Framework",
          "Delegated Development",
          "Source Control",
          "Flow Designer"
        ],
        "correctAnswers": [
          0,
          2,
          3
        ]
      },
      {
        "id": "q25",
        "type": "mcq",
        "text": "How do I make my accept solution widget conditional on page load in Service Portal?",
        "options": [
          "Use ng-if",
          "Use ngShow",
          "Use ngApp"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q26",
        "type": "mcq",
        "text": "Which of the following methods are useful in Access Control scripts?",
        "options": [
          "gs.hasRole() and current.isNewRecord()",
          "g_user.hasRole() and current.isNewRecord()",
          "g_user.hasRole() and current.isNew()",
          "gs.hasRole() and current.isNew()"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q27",
        "type": "mcq",
        "text": "Application developers configure ServiceNow using industry standard JavaScript to...",
        "options": [
          "Enable the right-click to edit the context menus on applications in the navigator",
          "Extend and add functionality",
          "Customize the organization's company logo and banner text",
          "Configure the outgoing email display name"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q28",
        "type": "mcq",
        "text": "Which one of the following is the baseline behavior of a table in a privately-scoped application?",
        "options": [
          "Any Business Rule can read, write, delete, and update from the table",
          "The table and its data are not accessible using web services",
          "All application scopes can read from the table",
          "Only artifacts in the table's application can read from the table"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q29",
        "type": "mcq",
        "text": "When working in the Form Designer, configuring the label of a field in a child table changes the label on which table(s)?",
        "options": [
          "Child table",
          "Base table",
          "Parent table",
          "All tables"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q30",
        "type": "mcq",
        "text": "Which one of the following returns true if the currently logged in user has the admin role in a server side script?",
        "options": [
          "gs.hasRole('admin')",
          "gs.hasRoleExactly('admin')",
          "g_form.hasRole('admin')",
          "g_form.hasRoleExactly('admin')"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q31",
        "type": "mcq",
        "text": "Which of the following is NOT supported by Flow Designer?",
        "options": [
          "Run a flow from a MetricBase Trigger",
          "Test a flow with rollback",
          "Use Delegated Developer",
          "Call a subflow from a flow"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q32",
        "type": "mcq",
        "text": "Which objects can you use in a Scheduled Script Execution (Scheduled Job) script?",
        "options": [
          "GlideSystem and current",
          "GlideRecord and current",
          "GlideSystem and GlideRecord",
          "GlideUser and GlideRecord"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q33",
        "type": "mcq",
        "text": "Which one of the following is true for a table with the \"Allow configuration\" Application Access option selected?",
        "options": [
          "Out of scope applications can add new tables to the scoped application",
          "Any user with the application's user role can modify the application's scripts",
          "Out of scope applications can create Business Rules for the table",
          "Only the in scope application's scripts can create Business Rules for the table"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q34",
        "type": "mcq",
        "text": "Which one of the following is NOT a method used for logging messages in a server-side script for a privately-scoped application?",
        "options": [
          "gs.error()",
          "gs.log()",
          "gs.warn()",
          "gs.debug()"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q35",
        "type": "mcq",
        "text": "Which platform feature can be used to determine the relationships between field in an Import Set table to field in an existing ServiceNow table?",
        "options": [
          "Business Service Management Map",
          "Transform Map",
          "CI Relationship Builder",
          "Data Sources"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q36",
        "type": "mcq",
        "text": "Which of the following is NOT a trigger type in Flow Designer?",
        "options": [
          "Schedule/Dates",
          "Record",
          "Outbound Email",
          "Application"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q37",
        "type": "mcq",
        "text": "Which one of the following is NOT true for the Weight field?",
        "options": [
          "A Weight value of zero means that no email should be sent",
          "The Weight value defaults to zero",
          "Only Notifications with the highest weight for the same record and recipients are sent",
          "A Weight value of zero means the Notification is always sent when the Notification\u2019s When to send criteria is met"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q38",
        "type": "mcq",
        "text": "When creating a Utilities Script Include. Identify the step that does not belong?",
        "options": [
          "Identify the table",
          "Script the function(s)",
          "Create a prototype object from the new class",
          "Create a class"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q39",
        "type": "mcq",
        "text": "Which one of the following is a list of Link types?",
        "options": [
          "Assessment, List of Records, Content Page, Roles",
          "List of Records, Separator, Catalog Type, Roles",
          "List of Records, Content Page, Order, URL (from arguments)",
          "Assessment, List of Records, Separator, Timeline Page"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q40",
        "type": "mcq",
        "text": "Which of the following writes a message to the system log but NOT to the syslog table unless debug has been activated?",
        "options": [
          "gs.info(\"Hello World\");",
          "gs.log(\"Hello World\");",
          "gs.print(\"Hello World\");"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q41",
        "type": "mcq",
        "text": "Which Application Access configuration field(s) are NOT available if the Can read configuration field is NOT selected?",
        "options": [
          "Can read does not affect the availability of other Application Access fields",
          "All access to this table via web services",
          "Can create, Can update, and Can delete",
          "Allow configuration"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q42",
        "type": "mcq",
        "text": "Here is the Business Rule script template: (function executeRule (current, previous /null when async/){ }) (current, previous); This type of JavaScript function is known as:",
        "options": [
          "Constructor",
          "Self-invoking",
          "Scoped",
          "Anonymous"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q43",
        "type": "mcq",
        "text": "When configuring a module, what does the Override application menu roles configuration option do?",
        "options": [
          "Admin is given access to the module even if Access Controls would ordinarily prevent access",
          "Self-Service users can access the module even though they do not have roles",
          "Users with access to the application menu can see the module even if they don't have the module role",
          "Users with the module role but without access to the application menu access the module"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q44",
        "type": "mcq",
        "text": "How many applications menus can an application have?",
        "options": [
          "3, one for an application's user modules, one for an application's administrator modules, and one for the ServiceNow administrator's modules",
          "As many as the application design requires",
          "1, which is used for all application modules",
          "2, one for an application's user modules and one for an application's administrator modules"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q45",
        "type": "mcq",
        "text": "Which of the following objects does a Display Business Rule NOT have access to?",
        "options": [
          "current",
          "GlideSystem",
          "previous",
          "g_scratchpad"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q46",
        "type": "mcq",
        "text": "A scoped application containing Flow Designer content dedicated to a particular application is called a(n):",
        "options": [
          "Action",
          "Spoke",
          "Bundle"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q47",
        "type": "mcq",
        "text": "What syntax is used in a Record Producer script to access values from Record Producer form fields?",
        "options": [
          "producer.variablename",
          "current.field_name",
          "producer<variableName>",
          "current.variable_name"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q48",
        "type": "mcq",
        "text": "Which source control operation is available from BOTH Studio and the Git Repository?",
        "options": [
          "Switch Branch",
          "Stash Local Changes",
          "Commit Changes",
          "Create Branch"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q49",
        "type": "mcq",
        "text": "Which one of the following client-side scripts apply to Record Producers?",
        "options": [
          "UI Scripts and UI Actions",
          "Catalog Client Scripts and Catalog UI Policies",
          "UI Scripts and Record Producer Scripts",
          "Client Scripts and UI Policies"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q50",
        "type": "mcq",
        "text": "How should Application Access be configured to prevent all other private application scopes from creating configuration records on an application's data tables?",
        "options": [
          "You must create Access Controls to prevent all other application scopes from creating configuration records on an application's data tables rather than using Application Access",
          "Set the Accessible from field value to This application scope only and de-select the Allow access to this table via web services option",
          "Set the Accessible from field value to All application scopes and de-select the Can create option",
          "Set the Accessible from field value to This application scope only"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q51",
        "type": "mcq",
        "text": "What is the output of the below code snippet? JavaScript var count = new GlideAggregate('incident'); count.addAggregate('MIN', 'sys_mod_count'); count.addAggregate('MAX', 'sys_mod_count'); count.addAggregate('AVG', 'sys_mod_count'); count.groupBy('category'); count.query(); while (count.next()){ var min = count.getAggregate('MIN', 'sys_mod_count'); var max = count.getAggregate('MAX', 'sys_mod_count'); var avg = count.getAggregate('AVG', 'sys_mod_count'); var category = count.category.getDisplayValue(); gs.log(category + \" Update counts: MIN = \" + min + \" MAX = \" + max + \" AVG = \" + avg); }",
        "options": [
          "Result is total number of times records have been modified using the MIN, MAX, and AVG values",
          "Result is total number of times records have been created using the MIN, MAX, and AVG values."
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q52",
        "type": "mcq",
        "text": "When configuring an Access Control rule which has no condition or script, which one of the following statements is NOT true?",
        "options": [
          "table.* will grant access to every field in a record",
          "table.field will grant access to a specific field in a record",
          "table.None will grant access to every record on the table",
          "table.id will grant access to a specific record on the table"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q53",
        "type": "mcq",
        "text": "Which one of the following is NOT required to link a ServiceNow application to a Git repository?",
        "options": [
          "URL",
          "Application name",
          "Password",
          "Username"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q54",
        "type": "msq",
        "text": "Which roles grant access to source control repository operations such as importing applications from source control, or linking an application to source control? (Select 2)",
        "options": [
          "source_control_admin",
          "source_control",
          "admin",
          "git_admin"
        ],
        "correctAnswers": [
          1,
          2
        ]
      },
      {
        "id": "q55",
        "type": "mcq",
        "text": "Which one of the following is NOT a debugging strategy for client-side scripts?",
        "options": [
          "g_form.addInfoMessage()",
          "Field Watcher",
          "gs.log()",
          "jslog()"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q56",
        "type": "mcq",
        "text": "Which one of the following is NOT a purpose of application scoping?",
        "options": [
          "Provide a way of tracking the user who developed an application",
          "Provide a namespace (prefix and scope name) to prevent cross application name collisions",
          "Provide controls for how scripts from another scope can alter tables in a scoped application",
          "Provide a relationship between application artifacts"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q57",
        "type": "mcq",
        "text": "Which one of the following is true?",
        "options": [
          "The execution order for a UI Policy's Scripts and Actions is determined at runtime",
          "A UI Policy's Actions execute before the UI Policy's Scripts",
          "A UI Policy's Scripts execute before the UI Policy's Actions",
          "A UI Policy's Actions and Scripts execute at the same time"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q58",
        "type": "msq",
        "text": "Which of the following are configured in an Email Notification? (Select 3)",
        "options": [
          "Who will receive the notification.",
          "What content will be in the notification.",
          "When to send the notification.",
          "How to send the notification."
        ],
        "correctAnswers": [
          0,
          1,
          2
        ]
      },
      {
        "id": "q59",
        "type": "mcq",
        "text": "In what order are ServiceNow Access Controls evaluated?",
        "options": [
          "field, table",
          "table, record",
          "table, field",
          "record, field"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q60",
        "type": "mcq",
        "text": "Application developers configure ServiceNow using industry standard JavaScript to\u2026",
        "options": [
          "Extend and add functionality",
          "Customize the organization\u2019s company logo and banner text",
          "Enable the right-click to edit the context menus on applications in the navigator",
          "Configure the outgoing email display name"
        ],
        "correctAnswers": [
          0
        ]
      }
    ]
  },
  {
    "id": "set_2",
    "title": "Set 2",
    "description": "60 Unique Questions",
    "questions": [
      {
        "id": "q1",
        "type": "mcq",
        "text": "Which of the following statements does NOT apply when extending an existing table?",
        "options": [
          "The new table inherits the functionality built into the parent table",
          "The new table inherits all of the fields from the parent table",
          "The parent table\u2019s Access Controls are evaluated when determining access to the new table\u2019s records and fields",
          "You must script and configure all required behaviors"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q2",
        "type": "mcq",
        "text": "How should Application Access be configured to prevent all other private application scopes from creating configuration records on an application\u2019s data tables?",
        "options": [
          "You must create Access Controls to prevent all other application scopes from creating configuration records on an application\u2019s data tables rather than using Application Access",
          "Set the Accessible from field value to This application scope only",
          "Set the Accessible from field value to This application scope only and de-select the Allow access to this table via web services option",
          "Set the Accessible from field value to All application scopes and de-select the Can create option"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q3",
        "type": "mcq",
        "text": "If the Create module field is selected when creating a table, what is the new module\u2019s default behavior?",
        "options": [
          "Display an empty homepage for the application",
          "Open an empty form so new records can be created",
          "Open a link to a wiki article with instructions on how to customize the behavior of the new module",
          "Display a list of all records from the table"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q4",
        "type": "mcq",
        "text": "Which of the following CANNOT be debugged using the Field Watcher?",
        "options": [
          "Access Controls",
          "Client Scripts",
          "Business Rules",
          "Script Includes"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q5",
        "type": "mcq",
        "text": "When creating a Utilities Script Include. Identify the step that does not belong.",
        "options": [
          "Identify the table",
          "Create a class",
          "Script the function(s)",
          "Create a prototype object from the new class"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q6",
        "type": "mcq",
        "text": "Which Report Type(s) can be created by right-clicking on a column header in a table\u2019s list?",
        "options": [
          "Bar Chart, Pie Chart, and Histogram",
          "Bar Chart, Pie Chart, Histogram, and Line",
          "Bar Chart",
          "Bar Chart and Pie Chart"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q7",
        "type": "mcq",
        "text": "When a ServiceNow instance requests information from a web service, ServiceNow is the web service:",
        "options": [
          "Specialist",
          "Publisher",
          "Provider",
          "Consumer"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q8",
        "type": "mcq",
        "text": "The source control operation used to store local changes on an instance for later application is called a(n).",
        "options": [
          "Update set",
          "Stash",
          "Branch",
          "Tag"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q9",
        "type": "mcq",
        "text": "What is the output of the below code snippet? JavaScript var count = new GlideAggregate('incident'); count.addAggregate('MIN','sys_mod_count'); count.addAggregate('MAX','sys_mod_count'); count.addAggregate('AVG','sys_mod_count'); count.groupBy('category'); count.query(); while(count.next()){ var min = count.getAggregate('MIN','sys_mod_count'); var max = count.getAggregate('MAX','sys_mod_count'); var avg = count.getAggregate('AVG','sys_mod_count'); var category = count.category.getDisplayValue(); gs.log(category +\" Update counts: MIN = \"+ min +\" MAX = \"+ max +\" AVG = \"+ avg); }",
        "options": [
          "It logs the total number of incident records grouped by category.",
          "It logs the minimum, maximum, and average update count (sys_mod_count) for incidents within each category.",
          "It throws a runtime execution error because sys_mod_count is a system field and cannot be aggregated.",
          "It prints out a single row combining all categories together."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q10",
        "type": "mcq",
        "text": "Which method call returns true only if the currently logged in user has the catalog_admin role and in no other case?",
        "options": [
          "g_user.hasRoleExactly('catalog_admin')",
          "g_user.hasRole('catalog_admin')",
          "gs.hasRole('catalog_admin')",
          "g_user.hasRoleFromList('catalog_admin')"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q11",
        "type": "mcq",
        "text": "Here is the Business Rule script template: JavaScript (function executeRule (current, previous /*null when async*/){ })(current, previous); This type of JavaScript function is known as:",
        "options": [
          "Named Function Declaration",
          "Immediately Invoked Function Expression (IIFE)",
          "Arrow Function Assignment",
          "Callback Lifecycle Hook"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q12",
        "type": "mcq",
        "text": "When managing global application files, you can NOT:",
        "options": [
          "Move an application file between global applications",
          "Delete application files",
          "Create application files",
          "Assign an application file to a specific scoped application"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q13",
        "type": "mcq",
        "text": "The option in Table configuration that allows this table to be extended from?",
        "options": [
          "Extensible",
          "Allow configuration",
          "Can extend",
          "Is extendable"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q14",
        "type": "mcq",
        "text": "Which of the following modules enables security rule debugging?",
        "options": [
          "Debug Security Rules",
          "Debug Business Rules",
          "Access Control Debugger",
          "Debug ACLs"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q15",
        "type": "mcq",
        "text": "Which of the following actions is not supported by Studio?",
        "options": [
          "Integrate with source control",
          "Format code indentation with JS Beautify",
          "Download only the required session logs.",
          "Enable context menu options to modify data"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q16",
        "type": "mcq",
        "text": "When ServiceNow receives an inbound email it attempts to match the sender to a user record. Which one of the following is NOT true?",
        "options": [
          "It matches based on the exact email address in the sys_user table.",
          "If no match is found, it automatically authenticates the user as guest.",
          "If multiple users share the same email address, it defaults to the user with the most roles.",
          "It checks the User [sys_user] table to find a matching account."
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q17",
        "type": "mcq",
        "text": "Which of the following functions is NOT available in the ServiceNow REST API?",
        "options": [
          "GET",
          "POST",
          "OPTIONS",
          "DELETE"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q18",
        "type": "mcq",
        "text": "What is true about homepages on mobile?",
        "options": [
          "Homepages are rendered with full layout complexity exactly like a desktop browser.",
          "Homepages are completely unsupported and cause a runtime exception.",
          "Dashboards and Applet Launchers are preferred over traditional homepages on mobile interfaces.",
          "Mobile layouts allow multiple side-by-side splits of standard desktop charts."
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q19",
        "type": "mcq",
        "text": "An application has a table named MyTable with the following three fields: field1, field2, field3. Table.none is set for READ for the Admin and Itil roles. Table.field3 is set for the READ by the Admin role only. What will the Itil role be able to read?",
        "options": [
          "field2, field3",
          "field1, field3",
          "field1, field2, field3",
          "field1, field2"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q20",
        "type": "mcq",
        "text": "Which of the following variables are NOT available in all Business Rules?",
        "options": [
          "current",
          "previous",
          "g_form",
          "gs"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q21",
        "type": "mcq",
        "text": "Which of the following is NOT a report type in ServiceNow reports?",
        "options": [
          "Pie",
          "Donut",
          "Card",
          "3D Scatter Plot"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q22",
        "type": "mcq",
        "text": "Which of the following would not be a good fit for an application to run on the ServiceNow instance?",
        "options": [
          "Applications that require extensive multi-player real-time video game rendering.",
          "Applications managing asset tracking and equipment distribution processes.",
          "Business applications requiring complex multi-department approval flows.",
          "Systems designed to audit and manage vendor contract deadlines."
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q23",
        "type": "mcq",
        "text": "Which of the following scripts do not always run on the server side?",
        "options": [
          "Script Includes",
          "Business Rule",
          "UI Action",
          "Script Action"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q24",
        "type": "mcq",
        "text": "What one of the following is the correct syntax for adding dynamic content to a notification's HTML message field?",
        "options": [
          "${current.field_name}",
          "${field_name}",
          "$field_name",
          "current.field_name"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q25",
        "type": "mcq",
        "text": "What are the core activities of a Workflow? (Select 7)",
        "options": [
          "Approval, Condition, Notification, Task, Timer, Utility, Subflow",
          "Form Layout, Dictionary, Script Include, Workspace, Metric, ACL, Flow",
          "Client Script, Script Include, Transform Map, Business Rule, Import Set, Data Policy, Data Stream",
          "Event, Property, Field, Rule, Script, Job, View"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q26",
        "type": "mcq",
        "text": "Which of the following objects does a before business rule have access to?",
        "options": [
          "current, previous, g_scratchpad, gs",
          "current, previous, g_form, g_user",
          "producer, current, response, status",
          "action, current, previous, execution"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q27",
        "type": "mcq",
        "text": "Which module creates a user for an Automated Test Framework?",
        "options": [
          "Create User",
          "ATF Users",
          "Test User Generation",
          "Automated Test Framework does not use real users, it builds temporary session wrappers."
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q28",
        "type": "mcq",
        "text": "When evaluating Access Controls, ServiceNow searches and evaluates:",
        "options": [
          "Only the first matching ACL rule found in alphabetical order.",
          "From the most specific match to the most generic match.",
          "Only field-level controls, completely skipping table configurations.",
          "From global system properties first, ignoring table context rules."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q29",
        "type": "mcq",
        "text": "Which of the following API methods are used when working with datetime in a privately scoped application?",
        "options": [
          "GlideDateTime",
          "gs.dateGenerate()",
          "CalendarDate()",
          "sys_date"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q30",
        "type": "mcq",
        "text": "What debugging method do you use in the server side scripting in a scoped application?",
        "options": [
          "gs.log()",
          "gs.info() or gs.debug()",
          "alert()",
          "console.log()"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q31",
        "type": "mcq",
        "text": "Which utility is used to determine if field names in an Import Set match the field names on the target table when importing data into ServiceNow?",
        "options": [
          "Auto Map Matching Fields",
          "Mapping Assist",
          "Data Dictionary Comparison",
          "Schema Visualizer"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q32",
        "type": "mcq",
        "text": "What intuitive development interface guides users through the initial application development process?",
        "options": [
          "Studio",
          "Guided Application Creator",
          "App Engine Studio",
          "Application Repository"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q33",
        "type": "mcq",
        "text": "Which of the following pops out a special field messages?",
        "options": [
          "g_form.showFieldMsg()",
          "g_form.addInfoMessage()",
          "g_form.showNotification()",
          "g_form.alert()"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q34",
        "type": "mcq",
        "text": "Which Script Debugger feature helps filter debugging searches to quickly narrow down script problems?",
        "options": [
          "Breakpoints",
          "Call Stack Analysis",
          "Script Tracer",
          "Console Watcher"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q35",
        "type": "mcq",
        "text": "What is not true about email notifications?",
        "options": [
          "They can be triggered directly by system events.",
          "They can contain static text mixed with dynamic record data placeholders.",
          "They can run custom client-side JavaScript calculations dynamically within the user's local email client box.",
          "They can specify recipients statically or extract them dynamically from reference fields."
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q36",
        "type": "mcq",
        "text": "How is access to Application menus and modules controlled?",
        "options": [
          "Application Access checkboxes",
          "Roles",
          "Client Scripts",
          "UI Policies"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q37",
        "type": "mcq",
        "text": "What is the main purpose of Integration Hub in ServiceNow?",
        "options": [
          "To compile scoped application code into local binary files.",
          "To execute automated UI testing scenarios across different web browsers.",
          "To provide reusable execution components (Spokes) that connect workflows to third-party external applications.",
          "To manage database schema layouts and index creation properties."
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q38",
        "type": "mcq",
        "text": "Which of the following are NOT methods from the GlideRecord API? (Select 2)",
        "options": [
          "addQuery() and query()",
          "get() and next()",
          "addInfoMessage() and hasRole()",
          "insert() and update()"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q39",
        "type": "mcq",
        "text": "How does ServiceNow match inbound email to existing records?",
        "options": [
          "By tracking explicit unique text patterns like a Watermark (MSGXXXXXX) or evaluating the In-Reply-To headers in the email metadata.",
          "By cross-referencing the sender's current IP routing subnet mask.",
          "By reading randomly indexed keyword weights within the email body.",
          "By evaluating whether the email includes an attached update set XML file."
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q40",
        "type": "mcq",
        "text": "Which one of the following is true about Client side scripted security?",
        "options": [
          "Client side scripts have access to the GlideSystem(gs) user methods",
          "Client side scripts have access to both GlideSystem(gs) and GlideUser(g_user) methods",
          "Client side scripts have access to the GlideUser(g_user) user methods",
          "Client side scripts can completely override database access controls defined in ACLs"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q41",
        "type": "mcq",
        "text": "Introduced in recent platform releases, which tool allows a developer to pause the execution of an automated process and inspect variables at specific steps without permanently committing database changes?",
        "options": [
          "Script Debugger with Session Pause",
          "Flow Debugger / Breakpoint stepping",
          "Automated Test Framework (ATF) Rollback Mocking",
          "Integration Hub Payload Inspector"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q42",
        "type": "msq",
        "text": "What is a known limitation when using record producers in ServiceNow?",
        "options": [
          "They cannot map variable data over to the target record's database fields.",
          "They insert records into the database before running any of their associated catalog client scripts.",
          "They are designed to map inputs into a single target record and do not natively manage complex multi-record relational hierarchies from a single submission without custom scripting.",
          "They can only be made visible on desktop layouts and are completely hidden from mobile viewports."
        ],
        "correctAnswers": [
          0,
          2
        ]
      },
      {
        "id": "q43",
        "type": "mcq",
        "text": "When a UI Policy is configured with both declarative UI Policy Actions (e.g. setting a field to mandatory) and custom UI Policy Scripts, what is the deterministic execution order?",
        "options": [
          "UI Policy Scripts run before UI Policy Actions execute.",
          "UI Policy Actions execute before UI Policy Scripts run.",
          "Execution order is randomly assigned at runtime based on browser performance.",
          "Both actions and scripts process asynchronously in parallel threads."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q44",
        "type": "msq",
        "text": "When utilizing Now Assist for Creator to generate script logic via natural language prompts, what is the platform's architectural stance on the generated code?",
        "options": [
          "The generated script is automatically marked read-only and cannot be altered by developers.",
          "It runs entirely inside a closed sandbox container that cannot interact with standard Glide API methods.",
          "It serves as a draft configuration that must be explicitly reviewed, validated, and saved by a human developer before it can execute in the instance runtime.",
          "It completely bypasses all table-level Access Control Lists (ACLs) when executed."
        ],
        "correctAnswers": [
          0,
          2
        ]
      },
      {
        "id": "q45",
        "type": "msq",
        "text": "In a Script Include, a developer iterates through a GlideRecord query pushing the short_description of each record into a JavaScript array: arr.push(gr.short_description);. After the loop finishes, the developer finds that every index in the array contains the description of the final record retrieved by the query. What causes this phenomenon?",
        "options": [
          "The array automatically sorts elements alphabetically by default.",
          "The developer pushed a reference to the GlideElement object pointer instead of evaluating the literal string value.",
          "The sys_id cache clears itself automatically on every iteration loop.",
          "Pushing to an array is restricted in scoped application scripts."
        ],
        "correctAnswers": [
          0,
          1
        ]
      },
      {
        "id": "q46",
        "type": "msq",
        "text": "A developer needs to change the label of an inherited field on an extended (child) table without altering the label on the parent table or other sibling tables. Which platform best practice must be used to achieve this localized effect?",
        "options": [
          "Modify the field label directly on the parent table and hide it from other child views using a client script.",
          "Formulate a new field override record in the System Documentation [sys_documentation] table specifically mapped to the child table.",
          "Recreate the field completely as a custom column on the child table using a new name.",
          "Alter the global system properties layout for field schemas."
        ],
        "correctAnswers": [
          0,
          1
        ]
      },
      {
        "id": "q47",
        "type": "mcq",
        "text": "The Application AppA has been configured to a minimum of four application administrators. The number of existing application administrators is two. What action can be performed?",
        "options": [
          "The platform disables the application entirely until the quota is filled.",
          "The platform blocks the deletion or removal of any more application administrators to prevent dropping further below the safety threshold.",
          "An administrator can clear the threshold setting via global application preferences instantly.",
          "All cross-scope reads to AppA tables are blocked."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q48",
        "type": "msq",
        "text": "While working on a custom application's schema, a developer deletes a single custom field. Unexpectedly, this results in the automatic deletion of multiple fields across several other tables. What type of field was most likely deleted?",
        "options": [
          "A Reference field linking back to a core table.",
          "A custom parent element field that was subsequently inherited by several child extended tables.",
          "A choice field using global system configurations.",
          "An encrypted string field holding secure keys."
        ],
        "correctAnswers": [
          0,
          1
        ]
      },
      {
        "id": "q49",
        "type": "mcq",
        "text": "A developer is writing an asynchronous (Async) Business Rule for a table located in a different application scope than the Business Rule record itself. Which of the following database operations CANNOT be selected for this rule's configuration?",
        "options": [
          "Insert",
          "Update",
          "Delete",
          "Query"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q50",
        "type": "mcq",
        "text": "Due to strict regional privacy regulations, a company must carefully manage how their instance data interacts with ServiceNow's Large Language Models (LLMs), including managing opt-in/opt-out features. Which role is specifically designed to govern GenAI data processing policies?",
        "options": [
          "admin",
          "ai_governance_admin",
          "now_assist_admin",
          "privacy_compliance_user"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q51",
        "type": "mcq",
        "text": "In modern ServiceNow platform releases, the server-side JavaScript engine has been upgraded to support newer coding standards. Which ECMAScript standard is now supported for server-side scripting?",
        "options": [
          "ECMAScript 5 (ES5) only",
          "ECMAScript 2021 (ES6+) standard capabilities via the modernized JavaScript engine",
          "CommonJS 2012 specification bindings",
          "V8 Native Assembly runtime syntax"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q52",
        "type": "mcq",
        "text": "In the Automated Test Framework (ATF), what is the systemic maximum limit for the number of test cases that can be added to a single Test Suite?",
        "options": [
          "50 test cases",
          "250 test cases",
          "1000 test cases",
          "There is no systemic limit; suites can accommodate any number of test cases."
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q53",
        "type": "mcq",
        "text": "In the context of the Zurich release, an organization implements Developer Sandboxes to facilitate parallel development. During the initialization of a new sandbox, how does the platform handle existing table data if the table is not explicitly defined in the sandbox template?",
        "options": [
          "It copies all records by default to ensure parity.",
          "It leaves the table completely empty in the sandbox to isolate test data.",
          "It throws a schema synchronization error and halts the initialization.",
          "It clones only the records created in the last 30 days."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q54",
        "type": "mcq",
        "text": "To proactively debug and evaluate whether a specific integration account has access to a REST endpoint without needing to initiate a live impersonation session, which tool should an administrator use?",
        "options": [
          "REST API Explorer",
          "Access Analyzer",
          "Script Tracer",
          "Integration Hub Dashboard"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q55",
        "type": "mcq",
        "text": "A developer encounters a bug where a client-side script executes successfully for an ITIL user but fails to execute as intended for the System Administrator (admin). The script logic is entirely dependent on the following condition: if (g_user.hasRoleExactly('itil')). What is the architectural reason for this behavior?",
        "options": [
          "The admin user does not explicitly hold the itil role record because the admin role inherits everything globally instead of assigning it directly.",
          "hasRoleExactly() is blocked for admin accounts due to security constraints.",
          "Client scripts are automatically ignored when an admin loads a form.",
          "Sibling role delegation overrides the evaluation loop."
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q56",
        "type": "mcq",
        "text": "A delegated developer attempts to allocate a new Developer Sandbox from within an existing sandbox environment but cannot locate the allocation module. What is the architectural reason for this limitation?",
        "options": [
          "Sandboxes can only be created and managed from the production instance or the primary non-production parent instance governing environment allocations.",
          "The developer has exceeded their maximum allowed Git repository branch limit.",
          "The sandbox environment has its table schema marked as read-only.",
          "Local updates sets must be committed before nesting sandboxes."
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q57",
        "type": "mcq",
        "text": "Assume a table called \"table\" exists and contains 3 fields: field1, field2, field3. Examine the Access Control list for \"table\" below: ACL: table (table-level read) - Roles: admin, itil ACL: table.field3 (field-level read) - Roles: admin Which field or fields can a user with the \"itil\" role read?",
        "options": [
          "field1, field2, field3",
          "field1, field2",
          "field3 only",
          "None of the fields"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q58",
        "type": "mcq",
        "text": "How are flow variables accessed in the Flow Designer data panel?",
        "options": [
          "By querying the sys_variable table via a script action step.",
          "They appear as data pills under the \"Flow Variables\" section in the Data panel on the right side of the interface.",
          "By referencing the current.variable_name syntax in a text string.",
          "Flow variables are global and cannot be isolated inside the data panel view."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q59",
        "type": "msq",
        "text": "The Access Analyzer can help view and analyze the access and permissions for which rule types? (Choose 3 answers)",
        "options": [
          "Table ACLs",
          "Client Scripts",
          "REST Endpoints",
          "Client-callable Script Includes",
          "UI Pages"
        ],
        "correctAnswers": [
          0,
          2,
          4
        ]
      },
      {
        "id": "q60",
        "type": "mcq",
        "text": "A developer attempts to determine if an incident record is inactive by executing the following server-side logic: if (gr.getValue('active')). The script block continues to execute even when the record is explicitly marked inactive. What is the technical mechanism driving this failure?",
        "options": [
          "getValue() returns a string value (\"false\"), which evaluates as truthy in standard JavaScript boolean comparisons.",
          "active is a restricted field that cannot be evaluated via server scripts.",
          "The GlideRecord object clears cache data when getValue is executed.",
          "The method only works if preceded by toString()."
        ],
        "correctAnswers": [
          0
        ]
      }
    ]
  },
  {
    "id": "set_3",
    "title": "Set 3",
    "description": "60 Unique Questions",
    "questions": [
      {
        "id": "q1",
        "type": "mcq",
        "text": "When managing application scoping, what determines the unique namespace prefix (e.g., x_company_app) applied to all artifacts within a newly created privately-scoped application?",
        "options": [
          "The value configured in the instance's global system properties and the application ID.",
          "A random alphanumeric string generated by the database engine at runtime.",
          "The developer manually types whatever text prefix they prefer for every single file.",
          "The source control Git repository endpoint URL layout."
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q2",
        "type": "mcq",
        "text": "An organization is preparing to deploy several custom AI models via the ServiceNow AI Platform. They require a designated user to configure the AI Control Tower workspace, manage the overarching AI Asset Inventory, and define enterprise-wide approval playbooks. Which specific role must be assigned?",
        "options": [
          "admin",
          "ai_control_tower_admin",
          "now_assist_admin",
          "ai_asset_manager"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q3",
        "type": "msq",
        "text": "As it relates to ServiceNow reporting, which of the following statements describes what a metric can do?",
        "options": [
          "A metric automatically forces database table encryption for reporting security fields.",
          "A metric measures and evaluates the effectiveness of IT service management processes by tracking data over time as it changes.",
          "A metric acts as a data pipeline to send platform reports directly to external storage.",
          "A metric replaces the need for Access Control Lists on reporting sources."
        ],
        "correctAnswers": [
          0,
          1
        ]
      },
      {
        "id": "q4",
        "type": "mcq",
        "text": "Which action performed on a role record makes it eligible to become an Application Administrator?",
        "options": [
          "Checking the \"Application Administrator\" box on the role form configuration.",
          "Extending the role directly from the global system admin profile.",
          "Assigning the role to a minimum of ten distinct users.",
          "Linking the role to a scoped update set template."
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q5",
        "type": "mcq",
        "text": "When building a flow in Flow Designer, how are data and variables generated by a trigger or a previous action accessed by subsequent actions in the interface?",
        "options": [
          "By writing background GlideRecord script blocks inside every action.",
          "By dragging and dropping data pills from the Data panel onto the configuration input fields of the subsequent actions.",
          "By extracting local XML configurations and re-importing them into the step.",
          "Variables cannot be shared between separate actions inside Flow Designer."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q6",
        "type": "mcq",
        "text": "Which of the following actions CANNOT be performed natively using a standard UI Policy without writing a script?",
        "options": [
          "Clear a field value dynamically when conditions match.",
          "Make a field read-only on a form.",
          "Hide a field section entirely from view.",
          "Change a field's requirement status to mandatory."
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q7",
        "type": "mcq",
        "text": "Which ServiceNow role provides a user with the ability to define templates, execute data generation profiles, and oversee the retirement of obsolete Developer Sandboxes?",
        "options": [
          "sandbox_coordinator",
          "admin",
          "developer_sandbox_admin",
          "team_dev_user"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q8",
        "type": "mcq",
        "text": "While navigating the CAD examination, candidates are frequently tested on recognizing invalid or \"trap\" API methods. Which of the following is NOT a valid method associated with the client-side GlideUser (g_user) API?",
        "options": [
          "hasRole()",
          "hasRoleExactly()",
          "hasRoleFromList()",
          "getUserName()"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q9",
        "type": "mcq",
        "text": "Where should an administrator navigate to reference many-to-many relationships that are available in the base system?",
        "options": [
          "System Definition > Many-to-Many Relationships",
          "System Properties > Relational Schema",
          "Application Access > Context Cross-Scope",
          "Data Policies > Structural Links"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q10",
        "type": "mcq",
        "text": "What is the primary purpose of configuring a UI Action in ServiceNow?",
        "options": [
          "To encrypt data records before saving them to the database.",
          "To create buttons, links, or context menu items on forms and lists to make custom functionality interactive.",
          "To run automated data parsing schemas on incoming email attachments.",
          "To configure backend scheduled jobs that run in the background at midnight."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q11",
        "type": "mcq",
        "text": "In an HR application, a developer needs to strictly prevent users from personalizing their list views to add the salary column, thereby preventing them from subsequently creating list-based reports against it. Which ACL operation is the architecturally correct method to achieve this?",
        "options": [
          "list_edit",
          "read",
          "report_view",
          "personalize_control"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q12",
        "type": "mcq",
        "text": "Which API provides methods to translate text into multiple languages in real life?",
        "options": [
          "TranslationHandler",
          "DynamicTranslation",
          "GlideLanguageAPI",
          "LocaleSwitcher"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q13",
        "type": "mcq",
        "text": "Which platform feature is expressly designed to parse incoming emails and then create or update database records based on the specific contents of that email?",
        "options": [
          "Email Client",
          "Inbound Email Actions",
          "Outbound Notification Triggers",
          "Email Processing Filters"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q14",
        "type": "mcq",
        "text": "An architect desires to establish a standard trigger condition that initiates a security protocol flow. This trigger must be utilized by multiple citizen developers across different applications, but the architect must ensure the citizen developers cannot alter the trigger's logic. Which Flow Designer capability satisfies this requirement?",
        "options": [
          "Flow Templates with locked configurations",
          "Shared Action parameters",
          "Subflow execution wrappers",
          "Advanced Script Includes"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q15",
        "type": "msq",
        "text": "Which of the following is NOT an example of when an application might use a Scheduled Script Execution (Scheduled Job)?",
        "options": [
          "To generate a recurring status report every Monday at 8:00 AM.",
          "To dynamically update the color of a form field immediately when a user changes a choice value.",
          "To automatically close inactive records after 14 days.",
          "To sync user profile tables with an external database every midnight."
        ],
        "correctAnswers": [
          0,
          1
        ]
      },
      {
        "id": "q16",
        "type": "mcq",
        "text": "A system administrator intends to grant a non-admin user the ability to build a scoped application using Delegated Development. Which of the following capabilities is the administrator explicitly prohibited from granting to the delegated developer?",
        "options": [
          "Ability to write Business Rules.",
          "Ability to configure tables and fields.",
          "Full system configuration rights (admin access properties) across global system tables.",
          "Ability to manage application security rules (ACLs)."
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q17",
        "type": "msq",
        "text": "What is the primary purpose of the coalesce field when importing data into ServiceNow?",
        "options": [
          "To encrypt rows during data transport.",
          "To act as a unique key to determine whether to update an existing record or create a new record.",
          "To automatically delete old data logs from the staging table.",
          "To map fields with different names together automatically."
        ],
        "correctAnswers": [
          0,
          1
        ]
      },
      {
        "id": "q18",
        "type": "mcq",
        "text": "Which property defines the minimum amount of the Application Administrator role users?",
        "options": [
          "glide.appadmin.minimum_threshold",
          "sn_app_adm.min_admin_count",
          "glide.security.scoped_admin.minimum_users",
          "glide.role.application_admin_count"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q19",
        "type": "mcq",
        "text": "Which table record contains the details of the tables involved in many-to-many relationships?",
        "options": [
          "Many-to-Many Definition [sys_m2m]",
          "Relation Schema [sys_relationship]",
          "Extended Table Definitions [sys_db_object]",
          "Dictionary Override [sys_dictionary_override]"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q20",
        "type": "msq",
        "text": "In a Business Rule, certain global variables are natively passed to the execution environment. Which of the following variables are strictly NOT available universally across all Business Rule types? (Choose 2)",
        "options": [
          "current",
          "previous",
          "gs",
          "g_form"
        ],
        "correctAnswers": [
          1,
          3
        ]
      },
      {
        "id": "q21",
        "type": "mcq",
        "text": "If a new custom table is created in a scoped application and absolutely no Access Control Lists (ACLs) are defined for it, what is the default level of access granted to standard users?",
        "options": [
          "Full read, write, create, and delete rights are granted globally.",
          "All operations are blocked by default for standard users to enforce security isolation.",
          "Users can read the data, but cannot update records.",
          "Standard users can modify the schema layouts freely."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q22",
        "type": "mcq",
        "text": "Following the deployment of a new Now Assist application, leadership wants to track the specific adoption metrics and value realization for that single application. Under the AI Control Tower framework, which role holds accountability for managing this specific asset's lifecycle and metrics?",
        "options": [
          "now_assist_admin",
          "ai_asset_owner",
          "admin",
          "value_realization_manager"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q23",
        "type": "mcq",
        "text": "When defining a brand new custom application in ServiceNow Studio, what determines the default menu name that will appear in the application navigator for users?",
        "options": [
          "The application scope name string.",
          "The Name field provided during application initialization.",
          "The primary table label property.",
          "The repository name configured in source control."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q24",
        "type": "msq",
        "text": "In an incident management application, a manager needs to prevent users from selecting the caller_id field when they are building new reports. What can the manager do to restrict this specific action?",
        "options": [
          "Delete the field from the system dictionary table.",
          "Create a field-level report_view Access Control List (ACL) that excludes standard user roles.",
          "Write a Client Script that clears the element on load.",
          "Set the field's visibility property to false using a UI Policy."
        ],
        "correctAnswers": [
          0,
          1
        ]
      },
      {
        "id": "q25",
        "type": "msq",
        "text": "In the context of ServiceNow's Team Development hierarchy, which statement accurately describes a developer's ability to push updates?",
        "options": [
          "Developers can push changes directly to any instance without establishing access keys.",
          "Changes are tracked locally and pushed upward to a centralized parent instance for reconciliation and code collision analysis.",
          "Pushing updates automatically clears out all historical database logs on production.",
          "Team development relies entirely on external file attachments instead of instance-to-instance connections."
        ],
        "correctAnswers": [
          0,
          1
        ]
      },
      {
        "id": "q26",
        "type": "msq",
        "text": "A report_view field ACL grants the report_admin role viewing access to the salary field in an Employee table. The report_admin has created a report on the Employee table grouped by the salary field. What is the result when users with the report_user role access the report?",
        "options": [
          "They see the entire report with all data fully populated.",
          "They receive a security access error message, and the specific field data is omitted or hidden from their view of the report structure.",
          "The report automatically deletes itself from the system cache.",
          "The browser window crashes due to an unauthorized query loop."
        ],
        "correctAnswers": [
          0,
          1
        ]
      },
      {
        "id": "q27",
        "type": "msq",
        "text": "According to ServiceNow scripting best practices, why must a developer explicitly choose to configure a Business Rule as \"Async\" rather than \"After\" when immediate user feedback is not required?",
        "options": [
          "Async rules run on the client browser thread to bypass server delays.",
          "Async rules execute on a background scheduler thread, freeing up the foreground user session thread and preventing page-load delay.",
          "After rules are deprecated and completely non-functional.",
          "Async rules allow the use of client-side g_form parameters."
        ],
        "correctAnswers": [
          0,
          1
        ]
      },
      {
        "id": "q28",
        "type": "mcq",
        "text": "Which of the below is not a valid state for a scheduled job in a ServiceNow instance?",
        "options": [
          "Ready",
          "Running",
          "Queued",
          "Paused"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q29",
        "type": "mcq",
        "text": "Traditional Workflows operate using a different paradigm than Flow Designer, relying on core execution activities. Which of the following is considered a platform function and NOT a core Workflow activity?",
        "options": [
          "Approval - User",
          "Timer",
          "Client Script Execution",
          "Run Script"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q30",
        "type": "mcq",
        "text": "How does the GlideQuery API resolve the logical filtering flaw inherent in the legacy GlideRecord API?",
        "options": [
          "It completely removes the need to use database indices.",
          "It performs strict type validation and throws immediate runtime exceptions if invalid field names or parameters are queried.",
          "It compiles code directly into Java bytecode arrays inside Studio.",
          "It changes all table access metrics into asynchronous background payloads automatically."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q31",
        "type": "mcq",
        "text": "When configuring a scoped application, which setting(s) for \"Runtime Access Tracking\" will cause the platform to automatically create records in the Application Cross-Scope Access table when scripts request access to out-of-scope resources?",
        "options": [
          "None",
          "Tracking",
          "Enforcing",
          "Tracking or Enforcing"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q32",
        "type": "msq",
        "text": "Which one of the following best describes what a flow is?",
        "options": [
          "A custom user interface layout configured entirely with HTML client elements.",
          "An automated sequence of actions designed to run on the platform when a specific trigger condition is met.",
          "A backend data import mapping routine used strictly for staging tables.",
          "A server-side scripting class that replaces script includes."
        ],
        "correctAnswers": [
          0,
          1
        ]
      },
      {
        "id": "q33",
        "type": "mcq",
        "text": "As organizations scale their use of Generative AI on the Now Platform, which application is specifically designed to connect strategy, governance, management, and performance for all AI across the enterprise?",
        "options": [
          "Integration Hub Dashboard",
          "AI Control Tower",
          "Studio",
          "Solution Builder Workspace"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q34",
        "type": "mcq",
        "text": "Why does a Display Business Rule NOT have access to the previous object?",
        "options": [
          "The previous object is reserved exclusively for Client Scripts.",
          "Display rules execute before any data is updated or committed, meaning there is no delta change state to evaluate.",
          "Display rules run entirely on the client side where server pointers are unavailable.",
          "The object is omitted to optimize database indexing speeds."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q35",
        "type": "msq",
        "text": "A developer intends to utilize Now Assist for Creator to draft a new application based on a business requirements document. What is the initial mechanism used to interface with the GenAI engine to generate the application architecture?",
        "options": [
          "Uploading an XML update set profile.",
          "Inputting a natural language text prompt describing the application's goals, tables, and workflows.",
          "Writing an advanced JavaScript wrapper function inside Studio.",
          "Connecting the instance directly to an external Git repository."
        ],
        "correctAnswers": [
          0,
          1
        ]
      },
      {
        "id": "q36",
        "type": "msq",
        "text": "What is the primary difference between a baseline Update Set and the Application Repository when deploying a custom application across company instances?",
        "options": [
          "Update Sets require a paid subscription license, while the Application Repository is free.",
          "Update Sets manage individual XML customization files manually pulled between instances, whereas the Application Repository manages clean, version-controlled installation packages deployed via a centralized repository interface.",
          "The Application Repository can only publish configuration data to global applications.",
          "Update Sets run on client browsers, while the repository handles server interactions."
        ],
        "correctAnswers": [
          0,
          1
        ]
      },
      {
        "id": "q37",
        "type": "mcq",
        "text": "What are the benefits of using Access Analyzer? (Choose 2 answers)",
        "options": [
          "It automatically speeds up server-side database querying performance metrics.",
          "It allows administrators to quickly identify and troubleshoot user access permissions without needing to impersonate profiles.",
          "It generates automated JavaScript UI client logic code blocks.",
          "It helps explicitly analyze and audit user, role, and group privileges against secured resources like tables and endpoints."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q38",
        "type": "mcq",
        "text": "Which of the following statements correctly identifies a core limitation of the Flow Debugger when contrasted with the Automated Test Framework (ATF)?",
        "options": [
          "The Flow Debugger cannot pause execution streams.",
          "The Flow Debugger does not natively rollback or undo data modifications made to the database during its execution loop.",
          "The Flow Debugger cannot be opened from within Flow Designer.",
          "The Flow Debugger is restricted strictly to global applications."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q39",
        "type": "msq",
        "text": "How can a developer pass data from a server-side Business Rule to a client-side Client Script before the form finishes loading?",
        "options": [
          "By utilizing the gs.log() message data cache structure.",
          "By populating values into properties on the g_scratchpad object within a Display Business Rule.",
          "By embedding a custom HTML tag directly into the table dictionary.",
          "By executing a synchronous GlideAjax loop from the server."
        ],
        "correctAnswers": [
          0,
          1
        ]
      },
      {
        "id": "q40",
        "type": "mcq",
        "text": "Why is it considered a strict platform anti-pattern to create Global Client Scripts (Client Scripts with the 'Global' checkbox checked running on all tables)?",
        "options": [
          "They run on every single form loaded across the entire instance, significantly degrading browser rendering performance and user experience.",
          "They are completely blocked from executing by modern web browsers due to security restrictions.",
          "They force the instance database to rebuild its search indices every hour.",
          "They convert all server scripts into synchronous operational states."
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q41",
        "type": "mcq",
        "text": "Which one of the following is true regarding Application Scope in ServiceNow?",
        "options": [
          "All applications share a single open namespace context across the entire platform.",
          "Application Scopes isolate custom applications, protecting their design artifacts and data from unauthorized external modification.",
          "Once an application scope is created, its name can be modified freely at any time.",
          "Scoped applications cannot utilize server-side Script Includes."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q42",
        "type": "mcq",
        "text": "A developer is working inside a Developer Sandbox and modifies the schema of a shared data table by adding a new custom column. What is the immediate consequence of this action regarding data isolation?",
        "options": [
          "The schema change immediately breaks all reporting engines in the production environment.",
          "The configuration change is safely isolated inside that specific sandbox environment and will not affect any upstream non-production or production environments until explicitly packaged and deployed.",
          "The platform deletes all records on the parent table to force schema re-indexing.",
          "The developer sandbox is locked down and marked read-only automatically."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q43",
        "type": "mcq",
        "text": "When initiating a new scoped application using the Guided Application Creator (GAC) in contemporary platform releases, which of the following is NOT a valid User Experience (UX) profile option available for generation?",
        "options": [
          "Classic Environment (Standard Forms/Lists)",
          "Workspace",
          "Mobile",
          "Terminal Text Command Interface"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q44",
        "type": "mcq",
        "text": "A compliance officer needs to monitor an AI agent deployed in the production environment to ensure it successfully blocks malicious inputs and prevents the leakage of sensitive data. Which specific feature of the AI Control Tower facilitates this monitoring?",
        "options": [
          "Flow Designer Dashboard",
          "AI Guardrails Logging & Analytics Workspace",
          "Studio Meta Search",
          "ATF Rollback Logs"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q45",
        "type": "mcq",
        "text": "In Flow Designer, an automated process is initiated by a trigger. Which of the following is an Action and NOT a valid trigger type for a flow?",
        "options": [
          "Created (Record-based)",
          "Weekly (Schedule-based)",
          "Send Email",
          "Inbound Email (Application-based)"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q46",
        "type": "mcq",
        "text": "Which of the following script configurations is versatile enough to execute either on the client-side within the browser or on the server-side depending on how it is configured by the developer?",
        "options": [
          "Business Rule",
          "UI Action",
          "Script Include",
          "Script Action"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q47",
        "type": "msq",
        "text": "When modifying a form layout using the Form Designer, how must a developer add a new section to the form?",
        "options": [
          "Write an advanced client script that renders a new container block.",
          "Click the \"+\" icon inside the form layout workspace layout or drag a new section component onto the designer panel.",
          "Create a custom table specifically to house the new layout metrics.",
          "Modify the global system properties schema manually using background scripts."
        ],
        "correctAnswers": [
          0,
          1
        ]
      },
      {
        "id": "q48",
        "type": "mcq",
        "text": "Which GlideSystem (gs) method should a developer use in a server-side script to write a message to the system log specifically categorized with a \"Warning\" severity level?",
        "options": [
          "gs.logWarning()",
          "gs.warn()",
          "gs.printWarning()",
          "gs.addErrorMessage()"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q49",
        "type": "mcq",
        "text": "According to recent platform development guidelines, which of the following is a limitation of using GlideRecord compared to GlideQuery or standard SQL?",
        "options": [
          "GlideRecord can only query a maximum of ten records at a time.",
          "GlideRecord does not throw compile-time or runtime typing exceptions for typos or non-existent fields, failing silently instead.",
          "GlideRecord cannot be used within server-side Business Rules.",
          "GlideRecord requires a specific browser plugin to run correctly."
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q50",
        "type": "msq",
        "text": "Which action prevents users from creating a report on list report columns with sensitive data? (Choose 2 answers)",
        "options": [
          "Creating a table-wide read ACL targeting the entire database.",
          "Formulating a field-level report_view ACL for the sensitive column.",
          "Writing a Client Script that applies g_form.setReadOnly() on load.",
          "Creating a field-level read ACL that restricts access to designated roles."
        ],
        "correctAnswers": [
          0,
          1
        ]
      },
      {
        "id": "q51",
        "type": "msq",
        "text": "When evaluating the boolean value of a field on a GlideRecord object in a server-side script (e.g. gr.active), why might strict equality (gr.active === true) fail unexpectedly?",
        "options": [
          "The active field value can only be evaluated on the client side.",
          "gr.active evaluates to an object reference pointer (GlideElement) rather than a native JavaScript primitive boolean value.",
          "The platform converts all boolean flags into numerical binaries at runtime.",
          "Strict equality operations are blocked inside scoped application environments."
        ],
        "correctAnswers": [
          0,
          1
        ]
      },
      {
        "id": "q52",
        "type": "msq",
        "text": "How must a Scheduled Script Execution (Scheduled Job) be configured to ensure it reliably executes on the last day of every month?",
        "options": [
          "Set the \"Run\" field to Monthly and manually input \"31\" as the execution day.",
          "Set the \"Run\" field to Monthly and configure the \"Day\" parameter value specifically to \"31\" or use a script condition block that checks if tomorrow matches day 1 of the next calendar month.",
          "Set the \"Run\" field to \"Last Day\" natively inside the selection picker.",
          "Configure a trigger block that loops through an array of month lengths."
        ],
        "correctAnswers": [
          0,
          1
        ]
      },
      {
        "id": "q53",
        "type": "msq",
        "text": "By default, what happens to a user's browser session immediately after they successfully submit a Record Producer from the Service Catalog?",
        "options": [
          "The browser displays a raw database XML confirmation payload structure.",
          "The user is redirected back to the catalog home page, a designated confirmation screen, or the newly generated target record page depending on configuration parameters.",
          "The session logouts the user automatically to clear session cache.",
          "The browser tab closes automatically without displaying information."
        ],
        "correctAnswers": [
          0,
          1
        ]
      },
      {
        "id": "q54",
        "type": "mcq",
        "text": "When creating a Script Include that needs to be called directly from a Client Script using GlideAjax, which two steps must be taken during configuration? (Choose two)",
        "options": [
          "Check the \"Client callable\" checkbox on the Script Include record.",
          "Extend the Script Include class from the GlideAjax prototype base.",
          "Configure the Script Include to run strictly as an asynchronous business rule hook.",
          "Set the Accessible from field exclusively to \"This application scope only\"."
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q55",
        "type": "mcq",
        "text": "Where can a delegated developer be added to an application in a ServiceNow instance that does not have the App Collaborator plug-in installed?",
        "options": [
          "System Security > Users and Groups",
          "All > Application Settings > Manage Developers",
          "Studio > File > Manage Developers",
          "Source Control > Settings > Group Access"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q56",
        "type": "mcq",
        "text": "Which module would you use to create a new modern automation of business logic such as multi-step approvals, automated tasks, and complex notifications without relying heavily on script execution?",
        "options": [
          "Business Rules Workflow Studio",
          "Flow Designer",
          "Workflow Editor",
          "Client Script Engine"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q57",
        "type": "mcq",
        "text": "What field type would you select if you want to query records from another table on a form?",
        "options": [
          "Use the Reference field type.",
          "Use the Date field type.",
          "Use the Phone Number field type.",
          "Use the String field type."
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q58",
        "type": "mcq",
        "text": "What do client-side scripts primarily control?",
        "options": [
          "User access",
          "Database and backend",
          "Playbook access",
          "Forms and Form Fields"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q59",
        "type": "mcq",
        "text": "What is the ServiceNow App Repository?",
        "options": [
          "A collection of files in a Git database",
          "A database containing ServiceNow apps",
          "Another name for update sets",
          "A Request table"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q60",
        "type": "mcq",
        "text": "What occurs when an existing table is extended in ServiceNow?",
        "options": [
          "You must script and configure all required behaviors",
          "The new table does not inherit any of the fields from the parent table",
          "The parent table's Access Controls are ignored when determining access to the new table's records and fields",
          "The new table inherits the functionality built into the parent table"
        ],
        "correctAnswers": [
          3
        ]
      }
    ]
  },
  {
    "id": "set_4",
    "title": "Set 4",
    "description": "60 Unique Questions",
    "questions": [
      {
        "id": "q1",
        "type": "mcq",
        "text": "What is the default action of the ACL engine if it encounters an empty or invalid ACL?",
        "options": [
          "A default ACL is applied",
          "The system grants temporary access",
          "The system denies access",
          "An access request is sent to the administrator"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q2",
        "type": "msq",
        "text": "Which one of the following database operations can be controlled with Application Access? (Select 3)",
        "options": [
          "Delete",
          "Create",
          "Update",
          "Query"
        ],
        "correctAnswers": [
          0,
          1,
          2
        ]
      },
      {
        "id": "q3",
        "type": "mcq",
        "text": "Which one of the following is NOT part of the Form Designer?",
        "options": [
          "Page header",
          "Form layout",
          "Field navigator",
          "Schema map"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q4",
        "type": "mcq",
        "text": "Which of the following objects does a Before Business Rule have access to in a script?",
        "options": [
          "All of the above",
          "Previous",
          "Current",
          "GlideRecord"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q5",
        "type": "mcq",
        "text": "What is a workflow context?",
        "options": [
          "It is a checked out workflow which is being edited",
          "The business reason or process for which a workflow is designed",
          "It is generated from a workflow version, executes activities, and follows transitions",
          "The table for which a workflow is defined plus any conditions such as \"Active is true\""
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q6",
        "type": "msq",
        "text": "Identify the way(s) an application can respond to an Event generated by the gs.eventQueue() method. (Select 2)",
        "options": [
          "Script Action",
          "Scheduled Script Execution (Scheduled Job)",
          "UI Policy",
          "Email Notification"
        ],
        "correctAnswers": [
          0,
          3
        ]
      },
      {
        "id": "q7",
        "type": "mcq",
        "text": "Which server-side object provides methods for working with dates when writing a script in a privately scoped application?",
        "options": [
          "GlideDateTime",
          "current",
          "GlideSystem",
          "GlideRecord"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q8",
        "type": "mcq",
        "text": "In a Business Rule, which one of the following returns true if the currently logged-in user has the admin role?",
        "options": [
          "gs.hasRoleExactly('admin')",
          "gs.hasRole('admin')",
          "g_form.hasRoleExactly('admin')",
          "g_form.hasRole('admin')"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q9",
        "type": "mcq",
        "text": "Which class is NOT part of the Client side scoped APIs?",
        "options": [
          "GlideAjax",
          "GlideForm",
          "GlideRecord",
          "GlideDialogWindow"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q10",
        "type": "msq",
        "text": "Why would you build a custom app? (Select 2)",
        "options": [
          "To fulfill a specific use case on internal processes",
          "To replace ServiceNow base tables",
          "To avoid using a code repository like GitHub or GitLab",
          "To create a custom integration for a 3rd party system"
        ],
        "correctAnswers": [
          0,
          3
        ]
      },
      {
        "id": "q11",
        "type": "mcq",
        "text": "When a ServiceNow instance requests information from a web service, ServiceNow is the web service ________",
        "options": [
          "Consumer",
          "Specialist",
          "Provider",
          "Publisher"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q12",
        "type": "mcq",
        "text": "Which server-side API debug log method is available for scoped applications?",
        "options": [
          "gs.print()",
          "gs.debuglog()",
          "gs.log()",
          "gs.info()"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q13",
        "type": "msq",
        "text": "Why create Applications in ServiceNow? (Select 3)",
        "options": [
          "To replace outdated, inadequate, custom business applications and processes",
          "To extend service delivery and management to all enterprise departments",
          "To allow users full access to all ServiceNow tables, records, and fields",
          "To extend the value of ServiceNow"
        ],
        "correctAnswers": [
          0,
          1,
          3
        ]
      },
      {
        "id": "q14",
        "type": "mcq",
        "text": "When selecting a data type for a field that will be displayed on a form, which of the following statements is NOT correct?",
        "options": [
          "Use the Date data type to enter the date and time of day",
          "Use the Choice data type to limit options in a field",
          "Use the String data type for a free-form text field",
          "Use the Phone Number data type to automate phone number data validation"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q15",
        "type": "mcq",
        "text": "Which one of the following is the correct Link Type to select when creating a module which opens the Record Producer UI for a user rather than the ServiceNow form UI?",
        "options": [
          "Script (from Arguments:)",
          "URL (from Arguments:)",
          "HTML (from Arguments:)",
          "Content Page"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q16",
        "type": "msq",
        "text": "Which one of the following is a debugging strategy for client-side scripts? (Select 2)",
        "options": [
          "gs.log()",
          "Field Watcher",
          "g_form.addInfoMessage()",
          "jslog()"
        ],
        "correctAnswers": [
          2,
          3
        ]
      },
      {
        "id": "q17",
        "type": "msq",
        "text": "When creating an application through the Guided Application Creator, what are the options for creating a table? (Select 3)",
        "options": [
          "Create a table from scratch",
          "Extend a table",
          "Use API calls",
          "Create a table from a template",
          "Run import jobs"
        ],
        "correctAnswers": [
          0,
          1
        ]
      },
      {
        "id": "q18",
        "type": "msq",
        "text": "Which are valid caller access field options? (Select 3)",
        "options": [
          "None",
          "Accessible from",
          "Allow Configuration",
          "Caller Tracking",
          "Caller Permission"
        ],
        "correctAnswers": [
          0,
          3
        ]
      },
      {
        "id": "q19",
        "type": "msq",
        "text": "What is required to link a ServiceNow application to a Git repository? (Select 3)",
        "options": [
          "User name",
          "Application name",
          "URL",
          "URI",
          "ACL"
        ],
        "correctAnswers": [
          0,
          2
        ]
      },
      {
        "id": "q20",
        "type": "msq",
        "text": "Which method can be used to install an application on a ServiceNow instance? (Select 3)",
        "options": [
          "Install an application from the Application Repository",
          "Download and install a third-party application from the ServiceNow Store",
          "Download from Stack Overflow",
          "Install from the Google Play Store",
          "Use the \"Install\" button on the application record"
        ],
        "correctAnswers": [
          0,
          1
        ]
      },
      {
        "id": "q21",
        "type": "mcq",
        "text": "When writing a Client Script to provide feedback targeted at a specific field, which method should be used?",
        "options": [
          "g_form.showFieldMsg()",
          "g_form.addInfoMessage()",
          "g_form.addFieldMsg()",
          "g_form.showInfoMessage()"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q22",
        "type": "mcq",
        "text": "Which of the following statements is NOT true for the Form Designer?",
        "options": [
          "To add a section to the form layout, drag it from the Field Types tab to the desired destination on the form.",
          "To create a new field on a form\u2019s table, drag the appropriate data type from the Field Types tab to the form and then configure the new field.",
          "To remove a field from the form layout, hover over the field to enable the Action buttons, and select the Delete (X) button.",
          "To add a field to the form layout, drag the field from the Fields tab to the desired destination on the form."
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q23",
        "type": "mcq",
        "text": "Which of the following is NOT a Flow Designer feature?",
        "options": [
          "Run a flow from a Catalog item",
          "Call a flow from another flow or subflow",
          "Add stages to a flow",
          "Test a flow using the \u201cTest\u201d feature"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q24",
        "type": "mcq",
        "text": "Assume a table called table exists and contains 3 fields: field1, field2, field3. Examine the Access Control list for table: Which field or fields can a user with the itil role read?",
        "options": [
          "All fields except field3",
          "field1, field2, and field3",
          "field1 and field3",
          "field3 only"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q25",
        "type": "msq",
        "text": "Which items are valid UI Action types in ServiceNow? (Select 3)",
        "options": [
          "Record navigation button",
          "List banner button",
          "List choice",
          "Form button",
          "Form choice"
        ],
        "correctAnswers": [
          0,
          1,
          3
        ]
      },
      {
        "id": "q26",
        "type": "mcq",
        "text": "Which one of the following is NOT an example of when an application might use a Scheduled Script Execution (Scheduled Job)?",
        "options": [
          "The application needs to send weekly email reminders to requestors for all records on a table",
          "The application needs to query the database every day to look for unassigned records",
          "The application needs to run a client-side script at the same time every day",
          "The application needs to run a clean up script on the last day of every month"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q27",
        "type": "msq",
        "text": "What data types of Flow Variables are supported to store record data? (Select 3)",
        "options": [
          "Array",
          "Integer",
          "Choice",
          "String",
          "Date"
        ],
        "correctAnswers": [
          1,
          3,
          4
        ]
      },
      {
        "id": "q28",
        "type": "mcq",
        "text": "When creating application tables, a user role is automatically added to the table record. Which other role does an application typically have?",
        "options": [
          "Application Fulfiller",
          "Application Manager",
          "Application Admin",
          "Application Super User"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q29",
        "type": "mcq",
        "text": "Which method call returns true only if the currently logged-in user has the catalog_admin role and in no other case?",
        "options": [
          "g_user.hasRoleExactly('catalog_admin')",
          "g_user.hasRoleFromList('catalog_admin')",
          "g_user.hasRole('catalog_admin')",
          "g_user.hasRoleOnly('catalog_admin')"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q30",
        "type": "msq",
        "text": "What data types of Flow Designer variables are supported to store record data and complex data? (Select 3)",
        "options": [
          "Label data type",
          "Integer",
          "Array.Reference",
          "Choice",
          "String"
        ],
        "correctAnswers": [
          1,
          3,
          4
        ]
      },
      {
        "id": "q31",
        "type": "mcq",
        "text": "Which one of the following objects CANNOT be used in a Script Action script?",
        "options": [
          "current",
          "event",
          "previous",
          "GlideRecord"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q32",
        "type": "mcq",
        "text": "When crafting a scoped application that contains flow actions, what is the application called?",
        "options": [
          "Action",
          "Spoke",
          "Bundle",
          "Flow"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q33",
        "type": "msq",
        "text": "Identify the ways an application can respond to an Event generated by the gs.eventQueue() method. (Select 2)",
        "options": [
          "Client Script",
          "Email Notification",
          "Scheduled Script Execution (Scheduled Job)",
          "Script Action",
          "UI Policy"
        ],
        "correctAnswers": [
          1,
          3
        ]
      },
      {
        "id": "q34",
        "type": "msq",
        "text": "In a privately-scoped application, which methods are used for logging messages in server-side scripts? (Select 3)",
        "options": [
          "gs.log()",
          "gs.logError()",
          "gs.debug()",
          "gs.info()",
          "gs.error()"
        ],
        "correctAnswers": [
          2,
          3,
          4
        ]
      },
      {
        "id": "q35",
        "type": "mcq",
        "text": "How must Application Access be configured to prevent all other private application scopes from creating configuration records on an application's data tables?",
        "options": [
          "Set the Accessible from field value to This application scope only",
          "You must create Access Controls to prevent all other application scopes from creating configuration records on an application's data tables rather than using Application Access",
          "Set the Accessible from field value to All application scopes and de-select the Can create option",
          "Set the Accessible from field value to This application scope only and de-select the Allow access to this table via web services option"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q36",
        "type": "mcq",
        "text": "What is the role of a formatter in Form Builder?",
        "options": [
          "To encrypt the form data before submission",
          "To generate reports from the form data",
          "To initialize the form data load sequence",
          "To display information that is not a field in the selected table record."
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q37",
        "type": "mcq",
        "text": "An application called My App has a table, MyAppTable, with this Application Access configuration: Accessible from: All application scopes Can read: Selected Can delete: Not selected Allow configuration: Selected Which of the following is true based on this configuration?",
        "options": [
          "No Business Rule can be written which successfully deletes all records from the MyAppTable table",
          "An application developer working in another privately scoped application can write a Business Rule for the MyAppTable table which successfully deletes all records from the MyAppTable table",
          "Any Application developer can write a Business Rule which successfully deletes all records from the MyAppTable",
          "An application developer working in the My App scope can write a Business Rule for the MyAppTable table which successfully deletes all records from the MyAppTable table"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q38",
        "type": "msq",
        "text": "Which business requirements and process(es) should be documented as part of the application development plan? (Select 4)",
        "options": [
          "Users/stakeholders",
          "Database capacity",
          "Business problem",
          "Data input/output",
          "Available licenses"
        ],
        "correctAnswers": [
          0,
          2,
          3
        ]
      },
      {
        "id": "q39",
        "type": "mcq",
        "text": "Which of the following statements is true about Guided Application Creator?",
        "options": [
          "The global scope option is turned on by default",
          "Default access controls are automatically created",
          "The welcome screen appears every time a new application is created",
          "A scoped application user role is automatically created"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q40",
        "type": "msq",
        "text": "What are the features of Flow Designer? (Select 3)",
        "options": [
          "Add stages to a flow.",
          "Call a flow from another flow or subflow.",
          "Test a flow using the \u201cRun as\u201d feature.",
          "Support Java Scripting code to test conditions that trigger the flow.",
          "Run a flow from a Catalog item."
        ],
        "correctAnswers": [
          0,
          2,
          4
        ]
      },
      {
        "id": "q41",
        "type": "mcq",
        "text": "Which condition would cause an ACL to be considered invalid?",
        "options": [
          "ACLs with roles that exist but are not active",
          "ACLs with user IDs that are not in the user table",
          "ACLs referencing deprecated API calls",
          "ACLs with a security attribute that does not exist"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q42",
        "type": "mcq",
        "text": "In an Email Notification, which one of the following is NOT true for the Weight field?",
        "options": [
          "Only Notifications with the highest weight for the same record and recipients are sent",
          "A Weight value of zero means that no email should be sent",
          "A Weight value of zero means the Notification is always sent when the Notification's When to send criteria is met",
          "The Weight value defaults to zero"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q43",
        "type": "mcq",
        "text": "What is the function of an embedded list in Form Builder?",
        "options": [
          "To secure the form data with a password and multi-factor authentication",
          "To integrate third-party applications",
          "To export form data to a CSV file",
          "To allow users to view or edit related lists without navigating away from the form"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q44",
        "type": "mcq",
        "text": "Which of the following methods is NOT part of the ServiceNow REST API?",
        "options": [
          "COPY",
          "POST",
          "DELETE",
          "GET"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q45",
        "type": "mcq",
        "text": "Exportitem table is extended from Item Table with the additional column of ItemCountry added. The Item table contains the columns ItemName and ItemQty. Which fields are available in the ExportItem Table?",
        "options": [
          "ItemName, ItemQty, and ItemCountry",
          "Only ItemCountry",
          "ItemCountry, Number",
          "Only ItemName, ItemQty"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q46",
        "type": "mcq",
        "text": "When creating an application through the Guided Application Creator, which of the following is NOT an option for creating a table?",
        "options": [
          "Extend a table",
          "Upload spreadsheet",
          "Create table from scratch",
          "Create table from template"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q47",
        "type": "mcq",
        "text": "Why is important that Deny-Unless ACLs are evaluated before Allow-If ACLs?",
        "options": [
          "To prioritize user-specific roles",
          "To reduce the number of valid user sessions",
          "To ensure faster processing time",
          "To restrict access by default and ensure security"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q48",
        "type": "mcq",
        "text": "Is it possible to change an application\u2019s scope?",
        "options": [
          "No, it\u2019s not possible",
          "Yes, it\u2019s possible",
          "Yes, but only from global scope to private scope",
          "Yes, but only from private scope to global scope"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q49",
        "type": "msq",
        "text": "The Task table is an example of which of the following? (Select 2)",
        "options": [
          "Parent class",
          "Legacy class",
          "Child class",
          "Base class"
        ],
        "correctAnswers": [
          0,
          3
        ]
      },
      {
        "id": "q50",
        "type": "msq",
        "text": "Once an application is ready to share, which of the following methods of publishing are supported by ServiceNow? (Select 3)",
        "options": [
          "Publish to an application repository",
          "Publish to a local drive",
          "Publish to the ServiceNow Store",
          "Publish to an Update Set",
          "Publish to a spreadsheet"
        ],
        "correctAnswers": [
          0,
          2,
          3
        ]
      },
      {
        "id": "q51",
        "type": "mcq",
        "text": "Which is an example of when an application might use a Scheduled Script Execution (Scheduled Job)?",
        "options": [
          "The application needs to run a client-side script at the same time every day.",
          "To validate form input fields before a record is submitted.",
          "The application needs to query the database every day to look for unassigned records.",
          "To display a custom welcome message when a user logs in."
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q52",
        "type": "msq",
        "text": "Which options are strategies for debugging client-side scripts? (Select 2)",
        "options": [
          "gs.log()",
          "jslog()",
          "gs.addErrorMessage()",
          "g_form.addInfoMessage()"
        ],
        "correctAnswers": [
          1,
          3
        ]
      },
      {
        "id": "q53",
        "type": "mcq",
        "text": "What happens to the List view when a new field is added to an existing table?",
        "options": [
          "The new field is added at the end of the List",
          "A List View is created with the new Field",
          "The new field is not added to the List view"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q54",
        "type": "msq",
        "text": "What are the ways to designate data tables when using Guided Application Creator (GAC)? (Select 3)",
        "options": [
          "Create a new table on the platform",
          "Use an existing table on the platform",
          "Use a freeform database",
          "Upload an existing spreadsheet",
          "Upload an existing PDF"
        ],
        "correctAnswers": [
          0,
          1,
          3
        ]
      },
      {
        "id": "q55",
        "type": "mcq",
        "text": "Which feature allows you to automate business logic for a particular application or process such as approvals, tasks notifications, and record operations?",
        "options": [
          "Flow Diagrams",
          "Action Sequences",
          "Flows",
          "Action Sets",
          "Task Flows"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q56",
        "type": "mcq",
        "text": "What is the Event Registry?",
        "options": [
          "A Workflow which is launched every time an Event is generated; used to debug Events",
          "The Event Log which lists all Events that have been generated",
          "A table containing a record for every Event known to the ServiceNow system which allows ServiceNow to react when Events are generated",
          "The method used in server side scripts to generate Events and pass parameters"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q57",
        "type": "mcq",
        "text": "What is a characteristic of Modules?",
        "options": [
          "Access to Modules is not controlled with roles",
          "Every Module must be associated with a table",
          "Every Module must be part of an Application Menu",
          "Modules cannot open forms or lists"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q58",
        "type": "msq",
        "text": "Which of the following statements must evaluate to true for a user to pass an Access Control? (Select 3)",
        "options": [
          "Scripts configured in the Access Control must evaluate to true.",
          "Conditions configured in the Access Control must evaluate to true.",
          "Other matching Access Controls for the records evaluate to true.",
          "The user has one of the roles specified in the Required roles related list.",
          "The user must be granted access through a business rule."
        ],
        "correctAnswers": [
          0,
          1,
          3
        ]
      },
      {
        "id": "q59",
        "type": "mcq",
        "text": "When a user reports that they are not able to see modules on the application navigator, what can you do, to see what modules are visible to them?",
        "options": [
          "Initiate a Connect Chat session",
          "Install the Bomgar plug-in",
          "Impersonate the user",
          "Launch a NowChat window",
          "Look up their password, so you can login with their account"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q60",
        "type": "mcq",
        "text": "What are the available Link types that can be assigned to a module in ServiceNow?",
        "options": [
          "Assessment, List of Records, Content Page, Separator",
          "List of Records, Separator, Catalog Type, Roles",
          "Assessment, List of Records, Content Page, Roles",
          "Assessment, List of Records, Separator, Timeline Page",
          "List of Records, Content Page, Separator, URL (from arguments:)"
        ],
        "correctAnswers": [
          3
        ]
      }
    ]
  },
  {
    "id": "set_5",
    "title": "Set 5",
    "description": "24 Unique Questions",
    "questions": [
      {
        "id": "q1",
        "type": "mcq",
        "text": "What is a function of an update set in ServiceNow Studio?",
        "options": [
          "To create new custom applications",
          "To manage configurations directly in a production environment",
          "To group configuration changes for transfer between instances",
          "To track and monitor system performance metrics"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q2",
        "type": "mcq",
        "text": "How can Administrators expand the list of supported file types for code search in ServiceNow Studio?",
        "options": [
          "By adding new file types to a custom search group",
          "By creating a new code search group",
          "By modifying the default code search table",
          "By configuring metadata synchronization settings"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q3",
        "type": "msq",
        "text": "Which client-side scripts apply to Record Producers? (Select 2)",
        "options": [
          "Fix Scripts",
          "Record Producer Policies",
          "UI Scripts",
          "Catalog Client Scripts",
          "Catalog UI Policies"
        ],
        "correctAnswers": [
          3,
          4
        ]
      },
      {
        "id": "q4",
        "type": "mcq",
        "text": "Group records are stored in which table?",
        "options": [
          "Group [sys_user_group]",
          "Group [sn_user_group]",
          "Group [u_sys_group]",
          "Group [s_sys_group]"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q5",
        "type": "mcq",
        "text": "Which fields are available in the ExportItem Table?",
        "options": [
          "Only ItemCountry",
          "Only ItemName, ItemQty",
          "ItemName, ItemQty, and ItemCountry",
          "ItemCountry, Number"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q6",
        "type": "mcq",
        "text": "What is displayed to delegated developers to package changes for deployment in ServiceNow Studio?",
        "options": [
          "Publish Button",
          "Export to XML",
          "Tools tab",
          "Update Set Picker"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q7",
        "type": "mcq",
        "text": "To see what scripts, reports, and other application artifacts will be in a published application:",
        "options": [
          "Open the list of Update Sets for the instance.",
          "Open the artifact records individually to verify the value in the Application field.",
          "Enter the name of the Application in the Global search field.",
          "Examine the Application Files Related List in the application to be published."
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q8",
        "type": "msq",
        "text": "Which are reasons an application could be developed on the ServiceNow platform? (Select 3)",
        "options": [
          "It uses multimedia features.",
          "It requires reporting capabilities.",
          "It needs workflow to manage processes.",
          "It requires low-level programming libraries.",
          "It uses forms extensively to interact with data."
        ],
        "correctAnswers": [
          1,
          2,
          4
        ]
      },
      {
        "id": "q9",
        "type": "mcq",
        "text": "In your data model, there is a relationship between the Assigned To user and their Manager. Breakdown Relations use this relationship that is current as of?",
        "options": [
          "When the Indicator is viewed.",
          "When the Breakdown Relations job is executed.",
          "When the Data Collector is executed.",
          "When the Breakdown Relation is updated."
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q10",
        "type": "mcq",
        "text": "Using Custom UI test step in Automated Test Framework, which of the following is NOT a testable page component?",
        "options": [
          "Form field values",
          "UI controls",
          "Buttons",
          "UI pages"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q11",
        "type": "mcq",
        "text": "Client-side scripts manage what?",
        "options": [
          "User access",
          "Forms and Form Fields",
          "Playbook access",
          "Database and backend"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q12",
        "type": "mcq",
        "text": "Which of the following is true for a table with the 'Allow configuration' Application Access option selected?",
        "options": [
          "Out-of-scope applications can add new tables to the scoped application.",
          "Any user with the application's user role can modify the application's scripts.",
          "Out-of-scope applications can create Business Rules for the table",
          "Only the in-scope application's scripts can create Business Rules for the table."
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q13",
        "type": "mcq",
        "text": "What plugin enables the Guided Application Creator?",
        "options": [
          "com.glide.sn-guided-app-creator",
          "com.glide.snc.apps_creator",
          "com.glide.service_creator",
          "com.snc.apps_creator_template"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q14",
        "type": "mcq",
        "text": "Which ServiceNow capability provides assistance to help other users obtain information, make decisions, and perform common work tasks via a messaging interface?",
        "options": [
          "Agent Workspace",
          "Virtual Agent",
          "Now Support",
          "Chat bot",
          "Knowledge Chat"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q15",
        "type": "mcq",
        "text": "Which of the following is NOT a caller access field option?",
        "options": [
          "Caller Tracking",
          "Caller Restriction",
          "None",
          "Caller Permission"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q16",
        "type": "mcq",
        "text": "From a form, what would you click to add additional fields to the form? (Select 2)",
        "options": [
          "Right click on header > Add > Field",
          "Context Menu > Configure > Form Layout",
          "Right click on header > Configure > UX Dashboard",
          "Context Menu > Form > Layout",
          "Context Menu > Form > Designer"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q17",
        "type": "mcq",
        "text": "What functionality is supported by Flow Designer?",
        "options": [
          "Flows can trigger off a record being deleted",
          "Call a subflow from a flow",
          "The role flow_operator can create and edit flows",
          "Flows can be \"Run as\u201d security admin"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q18",
        "type": "mcq",
        "text": "A custom table x_teddybear_project extends the Task table. The following ACLs are configured: Table ACL: x_teddybear_project | read (Role required: itil) Field ACLs: x_teddybear_project.field1 | read (No specific roles required) x_teddybear_project.field2 | read (No field-level ACL defined) x_teddybear_project.field3 | read (Role required: admin) Which field or fields can a user with the itil role read?",
        "options": [
          "All fields except field3",
          "field3 only",
          "field1 and field3",
          "All fields"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q19",
        "type": "mcq",
        "text": "Which table in ServiceNow stores the details of customizations included in an update set?",
        "options": [
          "Update Set [sys_update_set]",
          "Customer Update [sys_update_xml]",
          "Application Registry [sys_app]",
          "System Properties [sys_properties]"
        ],
        "correctAnswers": [
          1
        ]
      },
      {
        "id": "q20",
        "type": "msq",
        "text": "What are three ServiceNow table creation methods? (Select 3)",
        "options": [
          "Upload and turn a spreadsheet into a custom table",
          "Using Flow Designer",
          "Use the Now Experience Table Creator",
          "Using legacy Workflows",
          "Extend a table"
        ],
        "correctAnswers": [
          0,
          4
        ]
      },
      {
        "id": "q21",
        "type": "mcq",
        "text": "What is the Endpoint when configuring a REST Message?",
        "options": [
          "The command to the REST script to stop execution",
          "The provider response indicates there is no data to send back",
          "The URI of the WebServer",
          "The URI of the data to be accessed, queried, or modified"
        ],
        "correctAnswers": [
          3
        ]
      },
      {
        "id": "q22",
        "type": "mcq",
        "text": "What records are used to track cross-scope applications or scripts that request access to an application, application resource, or event?",
        "options": [
          "Caller tracking records",
          "Cross-scope access records",
          "Restricted caller access records",
          "Access control level records"
        ],
        "correctAnswers": [
          2
        ]
      },
      {
        "id": "q23",
        "type": "mcq",
        "text": "What is the name of the table relationship, where two or more tables are related in a bi-directional relationship, so that the related records are visible from both tables in a related list?",
        "options": [
          "Many to Many",
          "Extended",
          "Database View",
          "One to Many"
        ],
        "correctAnswers": [
          0
        ]
      },
      {
        "id": "q24",
        "type": "msq",
        "text": "What are the benefits of storing the majority of an Application\u2019s server-side script logic in a Script Include? (Select 3)",
        "options": [
          "This makes execution faster.",
          "Only run when called from a script.",
          "The script logic can be hidden when the Application is installed from the ServiceNow Store.",
          "For some changes to application logic there is only one place to make edits."
        ],
        "correctAnswers": [
          1,
          2,
          3
        ]
      }
    ]
  }
];
