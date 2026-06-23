# stage 1

restful apis creation includes the following :

->for creation of notification

POST/api/notification 
for these headers are authoization is bearer<token>
and application-json

the request include:
student id , title , message and other details

then the response we get will be:
the message of success and messageid will be generated

->for displaying the notification

GET/api/student/studentid/notifications

then the response we get is 
notification id, title, message , notification type and other details

->for patch request
PATCH/api/notification/notificationid/read

by using the above restapi we get success and message that is required

->for delete
DELETE/api/notication/notificationid
using this the response we get is :
success and message is sent

the above notifcation between client and server is based on web sockets.


# stage 2:

i basically recommend using the sql because it provides better performance and also gives better acid properties when compared to other databases

for student table:
create table student{
    student_id INT,
    name varchar(50),
    email varchar(50),
}

for notification table:
create table notification{
    notification_id INT,
    title VARCHAR (50),
    message VARCHAR(50),
    and other attributes of notification table
}


# Stage 3

based on the given query ->
the reason fro being slow is as follows->

Without indexing,the database performs a full table scan which becomes inefficient for large datasets.

the index has to be created :


CREATE INDEX idx_notifications
ON notifications(studentID, isRead, createdAt DESC);

indexs may also create:
Increased storage usage
Slower insert and updatge operations
Higher maintenance overhead

query for students receiving payment of interval 7 days
SELECT DISTINCT studentID
FROM notifications
WHERE notificationType = 'Placement'
AND createdAt >= NOW() - INTERVAL '7 days';


# Stage 4


Store frequently accessed notifications in cache 

Retrieve notifications in smaller sizess.

notifications are loaded only when needed



# Stage 5

Problems with Current Approach
 Slow Processing

sending notifications become difficult when no of student are increased


If an email service fails, notifications may be lost.




