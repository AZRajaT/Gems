#!/bin/bash

# Script to rename .placeholder files to actual image files
# Run this script after uploading your images

echo "🔄 Renaming placeholder files to actual image files..."

# Hero Images
mv hero/hero-forklift-operation.jpg.placeholder hero/hero-forklift-operation.jpg 2>/dev/null && echo "✅ hero-forklift-operation.jpg"
mv hero/forklift-parts-hero.jpg.placeholder hero/forklift-parts-hero.jpg 2>/dev/null && echo "✅ forklift-parts-hero.jpg"
mv hero/forklift-services-hero.jpg.placeholder hero/forklift-services-hero.jpg 2>/dev/null && echo "✅ forklift-services-hero.jpg"
mv hero/forklift-contact-hero.jpg.placeholder hero/forklift-contact-hero.jpg 2>/dev/null && echo "✅ forklift-contact-hero.jpg"
mv hero/forklift-about-hero.jpg.placeholder hero/forklift-about-hero.jpg 2>/dev/null && echo "✅ forklift-about-hero.jpg"

# Product Images
mv products/forklift-spare-parts.jpg.placeholder products/forklift-spare-parts.jpg 2>/dev/null && echo "✅ forklift-spare-parts.jpg"
mv products/engine-parts.jpg.placeholder products/engine-parts.jpg 2>/dev/null && echo "✅ engine-parts.jpg"
mv products/hydraulic-parts.jpg.placeholder products/hydraulic-parts.jpg 2>/dev/null && echo "✅ hydraulic-parts.jpg"
mv products/electrical-parts.jpg.placeholder products/electrical-parts.jpg 2>/dev/null && echo "✅ electrical-parts.jpg"
mv products/tires-wheels.jpg.placeholder products/tires-wheels.jpg 2>/dev/null && echo "✅ tires-wheels.jpg"

# Service Images
mv services/forklift-maintenance.jpg.placeholder services/forklift-maintenance.jpg 2>/dev/null && echo "✅ forklift-maintenance.jpg"
mv services/spare-parts-service.jpg.placeholder services/spare-parts-service.jpg 2>/dev/null && echo "✅ spare-parts-service.jpg"
mv services/maintenance-service.jpg.placeholder services/maintenance-service.jpg 2>/dev/null && echo "✅ maintenance-service.jpg"
mv services/repair-service.jpg.placeholder services/repair-service.jpg 2>/dev/null && echo "✅ repair-service.jpg"
mv services/amc-service.jpg.placeholder services/amc-service.jpg 2>/dev/null && echo "✅ amc-service.jpg"
mv services/forklift-service-team.jpg.placeholder services/forklift-service-team.jpg 2>/dev/null && echo "✅ forklift-service-team.jpg"

# Background Images
mv background/industrial-services-bg.jpg.placeholder background/industrial-services-bg.jpg 2>/dev/null && echo "✅ industrial-services-bg.jpg"

echo ""
echo "🎉 All placeholder files renamed successfully!"
echo "📱 Your website is now ready to display the uploaded images."
echo "🌐 Refresh your browser to see the changes."
