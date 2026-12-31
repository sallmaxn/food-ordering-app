-- Kovai Kitchen — SQL Server schema (portfolio demo)
CREATE DATABASE FoodOrderingDb;
GO
USE FoodOrderingDb;
GO

CREATE TABLE Categories (
    Id   INT IDENTITY(1,1) PRIMARY KEY,
    Name NVARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE MenuItems (
    Id          INT IDENTITY(1,1) PRIMARY KEY,
    CategoryId  INT NOT NULL REFERENCES Categories(Id),
    Name        NVARCHAR(100) NOT NULL,
    Description NVARCHAR(300) NULL,
    Price       DECIMAL(10,2) NOT NULL CHECK (Price > 0),
    IsVeg       BIT NOT NULL DEFAULT 1,
    IsAvailable BIT NOT NULL DEFAULT 1
);

CREATE TABLE Customers (
    Id      INT IDENTITY(1,1) PRIMARY KEY,
    Name    NVARCHAR(100) NOT NULL,
    Phone   NVARCHAR(15) NOT NULL,
    Address NVARCHAR(300) NOT NULL
);

CREATE TABLE Orders (
    Id           INT IDENTITY(1,1) PRIMARY KEY,
    CustomerId   INT NOT NULL REFERENCES Customers(Id),
    Status       NVARCHAR(30) NOT NULL DEFAULT 'Placed'
                 CHECK (Status IN ('Placed','Preparing','Out for delivery','Delivered','Cancelled')),
    Subtotal     DECIMAL(10,2) NOT NULL,
    Gst          DECIMAL(10,2) NOT NULL,
    DeliveryFee  DECIMAL(10,2) NOT NULL,
    Total        DECIMAL(10,2) NOT NULL,
    CreatedAtUtc DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);

CREATE TABLE OrderItems (
    Id         INT IDENTITY(1,1) PRIMARY KEY,
    OrderId    INT NOT NULL REFERENCES Orders(Id),
    MenuItemId INT NOT NULL REFERENCES MenuItems(Id),
    Quantity   INT NOT NULL CHECK (Quantity > 0),
    UnitPrice  DECIMAL(10,2) NOT NULL  -- price snapshot at order time
);

CREATE INDEX IX_MenuItems_CategoryId ON MenuItems(CategoryId);
CREATE INDEX IX_Orders_CustomerId ON Orders(CustomerId);
CREATE INDEX IX_OrderItems_OrderId ON OrderItems(OrderId);
GO

INSERT INTO Categories (Name) VALUES
('Breakfast'),('Main Course'),('Biryani'),('Snacks'),('Desserts'),('Beverages');

INSERT INTO MenuItems (CategoryId, Name, Description, Price, IsVeg) VALUES
(1,'Masala Dosa','Crispy dosa, spiced potato, chutney & sambar',90,1),
(3,'Chicken Dum Biryani','Seeraga samba rice, raita & salna',249,0),
(2,'Paneer Butter Masala','Creamy tomato gravy, paneer cubes',219,1),
(6,'Filter Coffee','Strong South Indian filter coffee',40,1);
GO
