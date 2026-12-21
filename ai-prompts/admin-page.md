I am building frontend pages for administration. I will handover the layouting to you. Just know that I am using TailwindCSS with Daisy UI, and designing them on Vite without any libraries (it's vite with multipage settings).

First, imagine that an administrator has already logged in, so what you are going to design and layout is the administration pages.

Now, listen to my description:

1. There will be more than one administrators. It can be as much as seven to nine admins. Each has their own specific roles. Only two has super powers (me and my friend). Think about their profile settings page. Everyone need to set their nickname, complete name, a profile picture. All are mandatory. And one optional field, which is the way of addressing (like Mr., Ms. etc). The super power admins can assign role to other admins. A role can be handled by one or more admins. The super power admins also have roles. They can do every roles, or limit their own roles.
2. On the front pages, there's a blog. The blog is only for reporting. The posts have dates, a pre-written text, a list of phrases and it's description (displayed by <li> element, in admin page will be text fields and textarea fields), and pictures (max six pics). So make fields for that. The blog writing is one of the available roles. Only one blog per day. So, if another admin want to create a report, they have to update already created blog or create new if none is created. If the try to create new if a blog is already created, there will be error alert telling that a blog is already created. And an admin cannot delete a report section created by another admin, so some already created fields by other admins are disabled. Super power admins can assign this role to any admins. (record creation).
3. Another role is writing a necessity report. The fields needed are date as date field (it's calendar in DaisyUI), division (like 'inventory', 'cleaning', etc) as select fields (only seven divisions), nature (like 'mid-term', 'urgent', etc) as select fields (only three choices), status (like 'done', 'waiting', etc) as select fields (only two choices), a text area field for paragraph, a contact (which is referring to one of admins) as select fields. Super power admins can assign this role to any admins. (record creation).
4. Next role is the creation of 'Room and Area'. Fields needed are name as input field (name of the room or area), function as text area fields, location as text area fields, directions as text area fields, equipments as input fields with options to add another items, tools as input fields with options to add another items, coordinators (referring to one or more admins) as select fields, pictures (max six). This role is only assigned to super power admins. When an admin is appointed as the coordinators, this room or area name will appear as disabled select dropdown when they add 'Equipment and Tools' record. (record creation).
5. Next role is the creation of 'Equipment and Tools'. Each has name as input field, category as select field (only two options, equipment or tools), quantity as number input, conditions which has two number input fields: 'functional' and 'broken', location as disabled select input (referring to one of already created 'Room and Area' according to the appointed coordinators), and a picture upload field (only one). Super power admins can assign this role to any admins. (record creation).
6. Next role is the creation of work program. Each has activity as textarea field, nature as select field (options are like 'frequently', 'occational', etc), scale as select field (options are like 'weekly', 'daily', etc), and status as select field (options like 'on going', etc). Super power admins can assign this role to any admins. (record creation)
7. Next is the creation of division. Each division has name as input field, task as multiple textarea fields (initially one with option to add another), scope as multiple textarea fields (initially one with option to add another), coordinators referring to one or more admins, and a picture upload fields, exactly one. Only super power admins can create, edit, update, or delete this records. (record creation)

So far, that's it. I want you to create the forms to produce those I already explain. But, don't forget, also display for things that are already created and options to delete or edit them. Every record can be updated, edited, or deleted.

For example, someone already created five equipment list. So, display them. Don't forget the pagination.

For work program records, display them as DaisyUI table with borders with no shadows.

Division records also as tables, two columns and five rows. First row is names, columns merged. Second row is pictures, columns merged. The third is tasks, the fourth is scopes, and the last is coordinators.

The 'Equipment and Tools' display are displayed as pictures. When someone click the pictures, a table is shown on a modal. Six columns two rows. The first row is for a picture, columns merged. The rest is as the data input.

Put a button to create new records on that record display pages. The forms to create the new records are loaded on another page, except the creation of records for work program, creating them on a modal.

If an admin has more than one roles, separate them on different pages, accessed through sidebar links.

You are going to design responsively (mobile, tablet, desktop). For mobile, use DaisyUI drawer sidebar style to put the links and navigations.

Don't forget to put the logged in profile on the top of the sidebar.

Also create a page to display notifications.

Don't forget the logout link too.

Now, create!
