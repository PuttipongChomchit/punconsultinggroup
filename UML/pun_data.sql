CREATE TABLE login (
  username VARCHAR(100) NOT NULL,
  upassword VARCHAR(16) NOT NULL,
  userType VARCHAR(100) NOT NULL,
  PRIMARY KEY (username),
  UNIQUE INDEX username (username ASC) VISIBLE
);

CREATE TABLE project (
  projectID INT NOT NULL AUTO_INCREMENT,
  title VARCHAR(150) NOT NULL,
  description longtext NOT NULL,
  
  data_now DATETIME NOT NULL,
  p_view INT,
  
  status INT NOT NULL,
  type VARCHAR(7) NOT NULL,
  price VARCHAR(20),
  rent VARCHAR(20),

  area VARCHAR(13),
  type_area INT NOT NULL,

  room_area VARCHAR(13),
  type_room_area INT NOT NULL,

  floor VARCHAR(13),
  project VARCHAR(200),
  
  address VARCHAR(100),
  moo VARCHAR(3),
  road VARCHAR(100),
  city VARCHAR(100),
  amphoe VARCHAR(100),
  district VARCHAR(100),
  postal_code VARCHAR(10),
  google_map VARCHAR(200),
  
  bedroom VARCHAR(5),
  bathroom VARCHAR(5),
  kitchen VARCHAR(5),
  living_room VARCHAR(5),
  parking VARCHAR(5),
  wifi BOOLEAN NOT NULL,
  
  nearby_places longtext,
  PRIMARY KEY (projectID)
);

CREATE TABLE project_img (
  id INT NOT NULL AUTO_INCREMENT,
  img LONGBLOB NOT NULL,
  file_size int not null,
  projectID INT NOT NULL,
  PRIMARY KEY (id, projectID), FOREIGN KEY (projectID)
  REFERENCES project (projectID)
);

CREATE TABLE  project_img (
  donationID INT NOT NULL,
  objective VARCHAR(100) NOT NULL,
  amount DOUBLE NOT NULL,
  donationIMG VARCHAR(100) NOT NULL,
  donation_name VARCHAR(200) NOT NULL,
  address_donation VARCHAR(250) NOT NULL,
  status_donation VARCHAR(100) NOT NULL,
  donation_date DATETIME NOT NULL,
  donator_taxpayerNo VARCHAR(13) NOT NULL,
  project_detail_project_detail_id INT NOT NULL,
  project_detail_project_projectID INT NOT NULL,
  project_detail_project_year VARCHAR(4) NOT NULL,
  PRIMARY KEY (donationID, project_detail_project_detail_id, project_detail_project_projectID, project_detail_project_year),
    FOREIGN KEY (donator_taxpayerNo)
    REFERENCES donator (taxpayerNo),
    FOREIGN KEY (project_detail_project_detail_id , project_detail_project_projectID , project_detail_project_year)
    REFERENCES project_detail (project_detail_id , project_projectID , project_year)
);

-- -----------------------------------------------------
-- Table project_picture
-- -----------------------------------------------------
CREATE TABLE  project_picture (
  project_pictureID VARCHAR(5) NOT NULL,
  project_picture VARCHAR(100) NOT NULL,
  project_detail_project_detail_id INT NOT NULL,
  PRIMARY KEY (project_pictureID),
    FOREIGN KEY (project_detail_project_detail_id)
    REFERENCES project_detail (project_detail_id)
);

-- -----------------------------------------------------
-- Table Receipt
-- -----------------------------------------------------
CREATE TABLE  Receipt (
  receiptID VARCHAR(5) NOT NULL,
  file_receipt VARCHAR(100) NOT NULL,
  receipt_date DATETIME NOT NULL,
  donation_donationID INT NOT NULL,
  PRIMARY KEY (receiptID),
    FOREIGN KEY (donation_donationID)
    REFERENCES donation (donationID)
);