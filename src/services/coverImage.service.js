const { S3Client, PutObjectCommand } = require("@aws-sdk/client-s3");

const s3 = new S3Client({
    region: process.env.AWS_REGION,
    credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
    }
});

async function uploadFile(file) {
    try {

        const cleanName = file.originalname.replace(/[^a-zA-Z0-9.]/g, "-");
        const fileName = `blog-project/images/cover-image_${Date.now()}_${cleanName}`;


        const command = new PutObjectCommand({
            Bucket: process.env.AWS_BUCKET_NAME,
            Key: fileName,
            Body: file.buffer,
            ContentType: file.mimetype
        })

        await s3.send(command);

        const fileUrl = `https://${process.env.AWS_BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/${fileName}`;

        return { url: fileUrl }

    } catch (err) {
        console.error("Cover Image Upload Error", err.message);
        throw err;

    }

}




module.exports = uploadFile;